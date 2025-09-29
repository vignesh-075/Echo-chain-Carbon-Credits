#!/usr/bin/env python3
"""
Deployment script for EcoChain Carbon Credits smart contracts
"""

import os
import json
from algosdk import account, mnemonic
from algosdk.v2client import algod
from beaker import client
from carbon_credit_nft import CarbonCreditNFT
from marketplace import CarbonCreditMarketplace

# Algorand configuration
ALGOD_ADDRESS = "https://testnet-api.algonode.cloud"
ALGOD_TOKEN = ""

def get_algod_client():
    """Initialize Algorand client"""
    return algod.AlgodClient(ALGOD_TOKEN, ALGOD_ADDRESS)

def create_account():
    """Create a new Algorand account for testing"""
    private_key, address = account.generate_account()
    print(f"Account Address: {address}")
    print(f"Account Mnemonic: {mnemonic.from_private_key(private_key)}")
    return private_key, address

def deploy_contracts():
    """Deploy both smart contracts"""
    algod_client = get_algod_client()
    
    # For demo purposes, create a test account
    # In production, use existing funded account
    private_key, address = create_account()
    
    print("🚀 Deploying EcoChain Carbon Credits Smart Contracts...")
    print(f"📍 Network: Algorand Testnet")
    print(f"👤 Deployer: {address}")
    
    try:
        # Deploy Carbon Credit NFT Contract
        print("\n📄 Deploying Carbon Credit NFT Contract...")
        nft_app = CarbonCreditNFT()
        nft_client = client.ApplicationClient(
            algod_client, 
            nft_app, 
            signer=private_key
        )
        
        # Create the application
        nft_app_id, nft_app_addr, nft_txn = nft_client.create()
        print(f"✅ Carbon Credit NFT Contract deployed!")
        print(f"   App ID: {nft_app_id}")
        print(f"   App Address: {nft_app_addr}")
        print(f"   Transaction ID: {nft_txn}")
        
        # Deploy Marketplace Contract
        print("\n🛒 Deploying Marketplace Contract...")
        marketplace_app = CarbonCreditMarketplace()
        marketplace_client = client.ApplicationClient(
            algod_client, 
            marketplace_app, 
            signer=private_key
        )
        
        # Create the application
        marketplace_app_id, marketplace_app_addr, marketplace_txn = marketplace_client.create()
        print(f"✅ Marketplace Contract deployed!")
        print(f"   App ID: {marketplace_app_id}")
        print(f"   App Address: {marketplace_app_addr}")
        print(f"   Transaction ID: {marketplace_txn}")
        
        # Save deployment info
        deployment_info = {
            "network": "testnet",
            "deployer_address": address,
            "contracts": {
                "carbon_credit_nft": {
                    "app_id": nft_app_id,
                    "app_address": nft_app_addr,
                    "transaction_id": nft_txn
                },
                "marketplace": {
                    "app_id": marketplace_app_id,
                    "app_address": marketplace_app_addr,
                    "transaction_id": marketplace_txn
                }
            },
            "deployed_at": "2024-01-01T00:00:00Z"
        }
        
        with open("deployment.json", "w") as f:
            json.dump(deployment_info, f, indent=2)
        
        print(f"\n🎉 Deployment completed successfully!")
        print(f"📄 Deployment info saved to deployment.json")
        
        return deployment_info
        
    except Exception as e:
        print(f"❌ Deployment failed: {str(e)}")
        return None

def fund_account(address):
    """Instructions for funding the account"""
    print(f"\n💰 To fund your account for testing:")
    print(f"1. Visit: https://testnet.algoexplorer.io/dispenser")
    print(f"2. Enter address: {address}")
    print(f"3. Request test ALGO tokens")
    print(f"4. Wait for confirmation and re-run deployment")

if __name__ == "__main__":
    print("🌱 EcoChain Carbon Credits - Smart Contract Deployment")
    print("=" * 60)
    
    # Check if we have deployment info already
    if os.path.exists("deployment.json"):
        print("📄 Found existing deployment.json")
        with open("deployment.json", "r") as f:
            deployment_info = json.load(f)
        print("✅ Contracts already deployed:")
        print(f"   NFT Contract: {deployment_info['contracts']['carbon_credit_nft']['app_id']}")
        print(f"   Marketplace: {deployment_info['contracts']['marketplace']['app_id']}")
    else:
        # Deploy contracts
        deployment_info = deploy_contracts()
        
        if deployment_info:
            print("\n🎯 Next Steps:")
            print("1. Fund your deployer account with test ALGO")
            print("2. Test contract interactions")
            print("3. Update frontend with contract addresses")
            print("4. Run integration tests")
        else:
            print("\n❌ Deployment failed. Please check your configuration.")
