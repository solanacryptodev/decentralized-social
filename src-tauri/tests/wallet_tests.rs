use decentralized_social_lib::wallet;
use ed25519_dalek::{Signature, Verifier, VerifyingKey};

#[tokio::test]
async fn test_wallet_flow() {
    // Setup State manually
    let state = wallet::WalletState::default();

    // 1. Initialize Identity
    let identity = state
        .initialize_identity()
        .await
        .expect("Failed to initialize identity");
    println!("Identity initialized: Pubkey={}", identity.pubkey);
    assert!(identity.pubkey.len() > 0);
    assert!(identity.did.starts_with("did:key:z"));

    // 2. Sign Message
    let message = "Hello Solana";
    let signature = state
        .sign_message(message.to_string())
        .await
        .expect("Failed to sign message");
    println!("Message signed. Signature: {}", signature);

    // 3. Verify Signature
    let public_key_bytes = bs58::decode(&identity.pubkey)
        .into_vec()
        .expect("Invalid pubkey base58");
    let verifying_key =
        VerifyingKey::from_bytes(&public_key_bytes.try_into().expect("Invalid pubkey length"))
            .expect("Invalid pubkey bytes");

    let signature_bytes = bs58::decode(&signature)
        .into_vec()
        .expect("Invalid signature base58");
    let signature_obj = Signature::from_bytes(
        &signature_bytes
            .try_into()
            .expect("Invalid signature length"),
    );

    verifying_key
        .verify(message.as_bytes(), &signature_obj)
        .expect("Signature verification failed");

    println!("Signature verified successfully!");
}
