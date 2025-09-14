import { 
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow, 
} from "@/components/ui/table";

const OrdersPage: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">

      <div className="w-11/12 md:w-10/12 xl:w-8/12 h-full flex flex-col justify-start items-center gap-6">
        <div className="w-full h-auto mb-4">
            <h1 className="text-lg md:text-xl lg:text-2xl xl:text-3xl text-gray-600 font-semibold">Manage Orders</h1>
            <p>Manage and track your orders</p>
        </div>

        <div className="w-full h-auto bg-white shadow-md rounded-lg flex flex-col gap-4 items-center border border-[#ccc] justify-start">
            <div className="w-full h-auto border-b border-[#ccc] rounded-tl-lg rounded-tr-lg px-3 py-2 bg-gray-50">
                <h3 className="font-semibold text-lg xl:text-xl">Order History</h3>
            </div>

            <div>

            </div>

            <Table>
                <TableCaption className="mb-6">A list of your recent invoices.</TableCaption>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[100px] md:text-base xl:text-lg">Order ID</TableHead>
                    <TableHead className="text-sm md:text-base xl:text-lg">Status</TableHead>
                    <TableHead className="text-sm md:text-base xl:text-lg">Qty Direct Card</TableHead>
                    <TableHead className="text-sm md:text-base xl:text-lg">Qty Link Tree Card</TableHead>
                    <TableHead className="text-sm md:text-base xl:text-lg">Amount</TableHead>
                    <TableHead className="w-[100px] text-sm md:text-base xl:text-lg text-right">Inspect</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>

                </TableBody>
            </Table>



        </div>

      </div>




    </div>
  );
};
export default OrdersPage;