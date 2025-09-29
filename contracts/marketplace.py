from pyteal import *
from beaker import *

class CarbonCreditMarketplace(Application):
    """
    Algorand Smart Contract for Carbon Credit Marketplace
    Handles buying, selling, and trading of carbon credits
    """
    
    # Global state
    marketplace_fee = ApplicationStateValue(
        stack_type=TealType.uint64,
        default=Int(250),  # 2.5% fee (250 basis points)
        descr="Marketplace fee in basis points"
    )
    
    total_volume = ApplicationStateValue(
        stack_type=TealType.uint64,
        default=Int(0),
        descr="Total trading volume in microAlgos"
    )
    
    active_listings = ApplicationStateValue(
        stack_type=TealType.uint64,
        default=Int(0),
        descr="Number of active listings"
    )
    
    admin_address = ApplicationStateValue(
        stack_type=TealType.bytes,
        default=Bytes(""),
        descr="Admin address"
    )

    @create
    def create(self):
        """Initialize the marketplace contract"""
        return Seq([
            self.admin_address.set(Txn.sender()),
            self.marketplace_fee.set(Int(250)),
            self.total_volume.set(Int(0)),
            self.active_listings.set(Int(0)),
            Approve()
        ])

    @external
    def create_listing(
        self,
        credit_amount: abi.Uint64,
        price_per_credit: abi.Uint64,
        project_type: abi.String,
        expiry_timestamp: abi.Uint64
    ):
        """
        Create a new carbon credit listing
        """
        return Seq([
            # Verify listing parameters
            Assert(credit_amount.get() > Int(0)),
            Assert(price_per_credit.get() > Int(0)),
            Assert(expiry_timestamp.get() > Global.latest_timestamp()),
            
            # Update active listings count
            self.active_listings.set(self.active_listings.get() + Int(1)),
            
            # Log listing creation
            Log(Concat(
                Bytes("LIST:"),
                Txn.sender(),
                Bytes(":"),
                Itob(credit_amount.get()),
                Bytes(":"),
                Itob(price_per_credit.get()),
                Bytes(":"),
                project_type.get()
            )),
            
            Approve()
        ])

    @external
    def purchase_credits(
        self,
        seller: abi.Address,
        credit_amount: abi.Uint64,
        max_price: abi.Uint64
    ):
        """
        Purchase carbon credits from a listing
        """
        total_cost = credit_amount.get() * max_price.get()
        marketplace_fee_amount = total_cost * self.marketplace_fee.get() / Int(10000)
        seller_amount = total_cost - marketplace_fee_amount
        
        return Seq([
            # Verify payment transaction
            Assert(Gtxn[1].type_enum() == TxnType.Payment),
            Assert(Gtxn[1].sender() == Txn.sender()),
            Assert(Gtxn[1].amount() >= total_cost),
            
            # Update trading volume
            self.total_volume.set(self.total_volume.get() + total_cost),
            
            # Log purchase
            Log(Concat(
                Bytes("PURCHASE:"),
                Txn.sender(),
                Bytes(":"),
                seller.get(),
                Bytes(":"),
                Itob(credit_amount.get()),
                Bytes(":"),
                Itob(total_cost)
            )),
            
            Approve()
        ])

    @external
    def cancel_listing(self, listing_id: abi.Uint64):
        """
        Cancel an active listing
        """
        return Seq([
            # Decrease active listings
            self.active_listings.set(self.active_listings.get() - Int(1)),
            
            # Log cancellation
            Log(Concat(
                Bytes("CANCEL:"),
                Txn.sender(),
                Bytes(":"),
                Itob(listing_id.get())
            )),
            
            Approve()
        ])

    @external(read_only=True)
    def get_marketplace_stats(self) -> abi.Tuple3[abi.Uint64, abi.Uint64, abi.Uint64]:
        """
        Get marketplace statistics
        """
        return (
            self.total_volume.get(),
            self.active_listings.get(),
            self.marketplace_fee.get()
        )

    @external
    def update_marketplace_fee(self, new_fee: abi.Uint64):
        """
        Update marketplace fee (admin only)
        """
        return Seq([
            Assert(Txn.sender() == self.admin_address.get()),
            Assert(new_fee.get() <= Int(1000)),  # Max 10% fee
            self.marketplace_fee.set(new_fee.get()),
            Approve()
        ])


if __name__ == "__main__":
    app = CarbonCreditMarketplace()
    print(app.compile_program().teal)
