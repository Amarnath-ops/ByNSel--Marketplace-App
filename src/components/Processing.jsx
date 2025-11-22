import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";
const Processing = () => {
    return (
        <div className="w-screen flex justify-center items-center h-full  backdrop-blur-md absolute top-15 overflow-x-hidden right-0">
            <div className="flex gap-4 flex-col absolute w-1/4 h-1/4 bg-gray-100 rounded-2xl justify-center items-center text-black ">
                <Badge variant="outline" className="text-black h-10 p-5 ">
                    <Spinner />
                    Processing
                </Badge>
            </div>
        </div>
    );
};

export default Processing;
