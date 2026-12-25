import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import { Link } from "react-router-dom";

export function HomeTabs({ data }) {
    if (!data || !data.locations) {
        return <div>Loading...</div>;
    }
    const groupByCity = (data) => {
        return data.locations?.reduce((acc, location) => {
            const city = location.city;
            if (!acc[city]) {
                acc[city] = [];
            }
            acc[city].push(location);
            return acc;
        }, {});
    };

    const groupedData = groupByCity(data);

    return (
        <div className="flex flex-col justify-center mb-20 w-4/5 mx-auto">
            <h1 className="text-3xl text-center font-bold mb-5">Popular Dhaka Neighborhoods</h1>
            <Tabs defaultValue="For_Sell" className="w-full space-y-5">
                <TabsList className="grid md:w-[400px] grid-cols-2 mx-auto">
                    <TabsTrigger value="For_Sell">For Sell</TabsTrigger>
                    <TabsTrigger value="For_Rent">For Rent</TabsTrigger>
                </TabsList>
                <TabsContent className='grid grid-cols-1 md:grid-cols-3 gap-5 relative text-white' value="For_Sell">

                    {Object.keys(groupedData).map((city, index) => (
                        <Card key={index} className="bg-white h-40 w-full flex flex-col bg-cover bg-center bg-no-repeat relative hover:shadow-lg">

                            <CardHeader>
                                <CardTitle className='text-2xl font-medium tracking-wide'>{city.charAt(0).toUpperCase() + city.slice(1)}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow z-10">
                                {groupedData[city].map((property, idx) => (
                                    property.type === "sell" && (
                                        <div key={idx} className="ml-4">
                                            <Link to={'#'} className="text-base hover:underline cursor-pointer">{property.location}</Link>
                                        </div>
                                    )
                                ))}
                            </CardContent>
                        </Card>
                    ))}

                </TabsContent>
                <TabsContent className='grid grid-col-1 md:grid-cols-3 gap-5' value="For_Rent">
                    {Object.keys(groupedData).map((city, index) => (
                        <Card key={index} className="w-full h-40 hover:shadow-lg">
                            <CardHeader>
                                <CardTitle className='text-2xl z-10 tracking-wide font-medium'>{city.charAt(0).toUpperCase() + city.slice(1)}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow z-10 text-[#270F42] tracking-wide">
                                {groupedData[city].map((property, idx) => (
                                    property.type === "rent" && (
                                        <div key={idx} className="ml-4">
                                            <Link to={'#'} className="text-base hover:underline cursor-pointer">{property.location}</Link>
                                        </div>
                                    )
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </TabsContent>
            </Tabs >
        </div >
    );
}

// import {
//     Card,
//     CardContent,
//     CardHeader,
//     CardTitle,
// } from "@/components/ui/card";
// import {
//     Tabs,
//     TabsContent,
//     TabsList,
//     TabsTrigger,
// } from "@/components/ui/tabs";
// import { groupDataSelector } from "@/states/atoms/atoms";
// // import { groupDataSelector } from "@/states/atoms/atoms";
// import { Link } from "react-router-dom";
// import { useRecoilValue, useRecoilValueLoadable } from "recoil";
// // import { useRecoilValue } from "recoil";

// export function HomeTabs({ data }) {
//     if (!data || !data.locations) {
//         return <div>Loading...</div>;
//     }
//     const groupByCity = (data) => {
//         return data.locations?.reduce((acc, location) => {
//             const city = location.city;
//             acc[city] = [];
//             if (!acc[city]) {
//             }
//             acc[city].push(location);
//             return acc;
//         }, {});
//     };

//     const groupedData = useRecoilValue(groupDataSelector);
//     console.log(groupedData)

//     return (
//         <div className="flex flex-col justify-center mb-20 w-4/5 mx-auto">
//             <h1 className="text-3xl text-center font-bold mb-5">Popular Dhaka Neighborhoods</h1>
//             <Tabs defaultValue="For_Sell" className="w-full space-y-5">
//                 <TabsList className="grid md:w-[400px] grid-cols-2 mx-auto">
//                     <TabsTrigger value="For_Sell">For Sell</TabsTrigger>
//                     <TabsTrigger value="For_Rent">For Rent</TabsTrigger>
//                 </TabsList>
//                 <TabsContent className='grid grid-cols-1 md:grid-cols-3 gap-5 relative text-white' value="For_Sell">

//                     {Object.keys(groupedData).map((city, index) => (
//                         <Card key={index} className="bg-white h-40 w-full flex flex-col bg-cover bg-center bg-no-repeat relative hover:shadow-lg">

//                             <CardHeader>
//                                 <CardTitle className='text-2xl font-medium tracking-wide'>{city.charAt(0).toUpperCase() + city.slice(1)}</CardTitle>
//                             </CardHeader>
//                             <CardContent className="flex-grow z-10">
//                                 {groupedData[city].map((property, idx) => (
//                                     property.type === "sell" && (
//                                         <div key={idx} className="ml-4">
//                                             <Link to={'#'} className="text-base hover:underline cursor-pointer">{property.location}</Link>
//                                         </div>
//                                     )
//                                 ))}
//                             </CardContent>
//                         </Card>
//                     ))}

//                 </TabsContent>
//                 <TabsContent className='grid grid-col-1 md:grid-cols-3 gap-5' value="For_Rent">
//                     {Object.keys(groupedData).map((city, index) => (
//                         <Card key={index} className="w-full h-40 hover:shadow-lg">
//                             <CardHeader>
//                                 <CardTitle className='text-2xl z-10 tracking-wide font-medium'>{city.charAt(0).toUpperCase() + city.slice(1)}</CardTitle>
//                             </CardHeader>
//                             <CardContent className="flex-grow z-10 text-[#270F42] tracking-wide">
//                                 {groupedData[city].map((property, idx) => (
//                                     property.type === "rent" && (
//                                         <div key={idx} className="ml-4">
//                                             <Link to={'#'} className="text-base hover:underline cursor-pointer">{property.location}</Link>
//                                         </div>
//                                     )
//                                 ))}
//                             </CardContent>
//                         </Card>
//                     ))}
//                 </TabsContent>
//             </Tabs >
//         </div >
//     );
// }
