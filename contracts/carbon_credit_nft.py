from pyteal import *
from beaker import *

class CarbonCreditNFT(Application):
    """
    Algorand Smart Contract for Carbon Credit NFTs
    Each NFT represents a verified carbon credit with environmental impact data
    """
    
    # Global state variables
    total_credits_issued = ApplicationStateValue(
        stack_type=TealType.uint64,
        default=Int(0),
        descr="Total carbon credits issued"
    )
    
    total_co2_offset = ApplicationStateValue(
        stack_type=TealType.uint64,
        default=Int(0),
        descr="Total CO2 offset in tons"
    )
    
    admin_address = ApplicationStateValue(
        stack_type=TealType.bytes,
        default=Bytes(""),
        descr="Admin address for contract management"
    )
    
    # Local state for user accounts
    user_credits_owned = AccountStateValue(
        stack_type=TealType.uint64,
        default=Int(0),
        descr="Number of credits owned by user"
    )
    
    user_co2_offset = AccountStateValue(
        stack_type=TealType.uint64,
        default=Int(0),
        descr="Total CO2 offset by user in tons"
    )
    
    user_eco_score = AccountStateValue(
        stack_type=TealType.uint64,
        default=Int(0),
        descr="User's eco-score for gamification"
    )

    @create
    def create(self):
        """Initialize the carbon credit NFT contract"""
        return Seq([
            self.admin_address.set(Txn.sender()),
            self.total_credits_issued.set(Int(0)),
            self.total_co2_offset.set(Int(0)),
            Approve()
        ])

    @external
    def mint_carbon_credit(
        self,
        recipient: abi.Address,
        co2_amount: abi.Uint64,
        project_id: abi.String,
        verification_hash: abi.String
    ):
        """
        Mint a new carbon credit NFT
        Args:
            recipient: Address to receive the carbon credit
            co2_amount: Amount of CO2 offset in tons
            project_id: Environmental project identifier
            verification_hash: IPFS hash of verification documents
        """
        return Seq([
            # Only admin can mint credits
            Assert(Txn.sender() == self.admin_address.get()),
            
            # Update global state
            self.total_credits_issued.set(self.total_credits_issued.get() + Int(1)),
            self.total_co2_offset.set(self.total_co2_offset.get() + co2_amount.get()),
            
            # Update recipient's local state
            self.user_credits_owned[recipient.get()].set(
                self.user_credits_owned[recipient.get()].get() + Int(1)
            ),
            self.user_co2_offset[recipient.get()].set(
                self.user_co2_offset[recipient.get()].get() + co2_amount.get()
            ),
            
            # Award eco-score points (1 point per ton of CO2)
            self.user_eco_score[recipient.get()].set(
                self.user_eco_score[recipient.get()].get() + co2_amount.get()
            ),
            
            # Log the minting event
            Log(Concat(
                Bytes("MINT:"),
                Itob(co2_amount.get()),
                Bytes(":"),
                project_id.get(),
                Bytes(":"),
                verification_hash.get()
            )),
            
            Approve()
        ])

    @external
    def transfer_credit(
        self,
        from_addr: abi.Address,
        to_addr: abi.Address,
        credit_amount: abi.Uint64
    ):
        """
        Transfer carbon credits between addresses
        """
        return Seq([
            # Verify sender authorization
            Assert(Or(
                Txn.sender() == from_addr.get(),
                Txn.sender() == self.admin_address.get()
            )),
            
            # Check sufficient balance
            Assert(self.user_credits_owned[from_addr.get()].get() >= credit_amount.get()),
            
            # Update balances
            self.user_credits_owned[from_addr.get()].set(
                self.user_credits_owned[from_addr.get()].get() - credit_amount.get()
            ),
            self.user_credits_owned[to_addr.get()].set(
                self.user_credits_owned[to_addr.get()].get() + credit_amount.get()
            ),
            
            # Log transfer
            Log(Concat(
                Bytes("TRANSFER:"),
                from_addr.get(),
                Bytes(":"),
                to_addr.get(),
                Bytes(":"),
                Itob(credit_amount.get())
            )),
            
            Approve()
        ])

    @external
    def retire_credit(self, credit_amount: abi.Uint64):
        """
        Retire carbon credits (permanently remove from circulation)
        This represents actual carbon offset usage
        """
        return Seq([
            # Check sufficient balance
            Assert(self.user_credits_owned[Txn.sender()].get() >= credit_amount.get()),
            
            # Remove credits from circulation
            self.user_credits_owned[Txn.sender()].set(
                self.user_credits_owned[Txn.sender()].get() - credit_amount.get()
            ),
            
            # Award bonus eco-score for retiring credits
            self.user_eco_score[Txn.sender()].set(
                self.user_eco_score[Txn.sender()].get() + (credit_amount.get() * Int(2))
            ),
            
            # Log retirement
            Log(Concat(
                Bytes("RETIRE:"),
                Txn.sender(),
                Bytes(":"),
                Itob(credit_amount.get())
            )),
            
            Approve()
        ])

    @external(read_only=True)
    def get_user_stats(self, user: abi.Address) -> abi.Tuple3[abi.Uint64, abi.Uint64, abi.Uint64]:
        """
        Get user statistics: credits owned, CO2 offset, eco-score
        """
        return (
            self.user_credits_owned[user.get()].get(),
            self.user_co2_offset[user.get()].get(),
            self.user_eco_score[user.get()].get()
        )

    @external(read_only=True)
    def get_global_stats(self) -> abi.Tuple2[abi.Uint64, abi.Uint64]:
        """
        Get global platform statistics
        """
        return (
            self.total_credits_issued.get(),
            self.total_co2_offset.get()
        )

    @external
    def update_admin(self, new_admin: abi.Address):
        """
        Transfer admin privileges to a new address
        """
        return Seq([
            Assert(Txn.sender() == self.admin_address.get()),
            self.admin_address.set(new_admin.get()),
            Approve()
        ])


# Compile the smart contract
if __name__ == "__main__":
    app = CarbonCreditNFT()
    print(app.compile_program().teal)
