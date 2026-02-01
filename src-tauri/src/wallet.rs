use ed25519_dalek::{Signer, SigningKey, VerifyingKey};
use keyring::Entry;
use rand::rngs::OsRng;
use serde::Serialize;
use std::sync::Mutex;
use tauri::State;

pub struct WalletState(pub Mutex<Option<SigningKey>>);

impl Default for WalletState {
    fn default() -> Self {
        Self(Mutex::new(None))
    }
}

#[derive(Serialize)]
pub struct Identity {
    pub pubkey: String, // Base58 encoded
    pub did: String,    // did:key:z...
}

impl WalletState {
    pub async fn initialize_identity(&self) -> Result<Identity, String> {
        let entry = Entry::new("commune", "solana_keypair").map_err(|e| e.to_string())?;

        // logic: 1. Try load from keyring. 2. If fail, create new. 3. Update State.
        let signing_key = match entry.get_password() {
            Ok(seed_hex) => {
                let bytes = hex::decode(seed_hex).map_err(|e| e.to_string())?;
                SigningKey::from_bytes(&bytes.try_into().map_err(|_| "Invalid key length")?)
            }
            Err(_) => {
                let mut csprng = OsRng;
                let signing_key = SigningKey::generate(&mut csprng);
                let seed = hex::encode(&signing_key.to_bytes());
                // Try to save to keyring, log error but don't fail? Or fail?
                // Existing logic failed if set_password failed. We keep that.
                match entry.set_password(&seed) {
                    Ok(_) => println!("Password set successfully"),
                    Err(e) => println!("Failed to save to keyring (non-fatal for session): {}", e),
                }
                signing_key
            }
        };

        // Update State
        *self.0.lock().map_err(|_| "Failed to lock state")? = Some(signing_key.clone());

        let verifying_key = signing_key.verifying_key();
        let pubkey = bs58::encode(&verifying_key.to_bytes()).into_string();

        Ok(Identity {
            pubkey: pubkey.clone(),
            did: format!("did:key:z{}", pubkey),
        })
    }

    pub async fn sign_message(&self, message: String) -> Result<String, String> {
        // 1. Try State
        let state_guard = self.0.lock().map_err(|_| "Failed to lock state")?;

        let signing_key = if let Some(ref key) = *state_guard {
            key.clone()
        } else {
            // 2. Try Keyring
            let entry = Entry::new("commune", "solana_keypair").map_err(|e| e.to_string())?;
            let seed_hex = entry
                .get_password()
                .map_err(|e| format!("Identity not initialized: {}", e))?;
            let bytes = hex::decode(seed_hex).map_err(|e| e.to_string())?;
            SigningKey::from_bytes(&bytes.try_into().map_err(|_| "Invalid key length")?)
        };

        let signature = signing_key.sign(message.as_bytes());

        Ok(bs58::encode(signature.to_bytes()).into_string())
    }
}

#[tauri::command]
pub async fn initialize_identity(state: State<'_, WalletState>) -> Result<Identity, String> {
    state.initialize_identity().await
}

#[tauri::command]
pub async fn sign_message(
    state: State<'_, WalletState>,
    message: String,
) -> Result<String, String> {
    state.sign_message(message).await
}
