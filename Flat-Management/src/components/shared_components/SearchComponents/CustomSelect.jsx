import { useState } from "react";
import { IoMdArrowDropup, IoMdArrowDropdown } from "react-icons/io";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ButtonGroup from "./ButtonGroup";

const CustomSelect = ({ tabTextOne, tabTextTwo, stateText, isOpen, onToggle, firstTabContent, secondTabContent }) => {
    const [selectedOption, setSelectedOption] = useState(stateText);

    const handleSelect = (option) => {
        setSelectedOption(option);
    };

    return (
        <div>
            <div className='w-full relative bg-background border rounded-md px-5 py-3 h-auto flex justify-between'>
                {selectedOption}
                <div className="cursor-pointer text-[#6633ff] relative" onClick={onToggle}>
                    {!isOpen ? <IoMdArrowDropup className="text-2xl" /> : <IoMdArrowDropdown className="text-2xl" />}
                    {isOpen && <div className="w-4 left-1/2 -translate-x-1/2 h-4 -bottom-9 transition-transform rotate-45 bg-background border-background absolute"></div>}
                </div>
                {isOpen && (
                    <div className={`flex bg-background rounded-md border z-50 pb-4 border-background shadow-lg shadow-black flex-col space-y-3 w-full min-w-fit px-3 ${isOpen ? "block absolute top-16 left-0" : "hidden"}`}>
                        <p className="font-semibold text-lg p-0">Purpose</p>
                        <div className=" gap-2 rounded-md">
                            <Tabs defaultValue={selectedOption} onValueChange={handleSelect} className="w-full h-full flex flex-col">
                                <TabsList className="grid w-full grid-cols-2 border border-blue-500">
                                    <TabsTrigger className="w-full" value={tabTextOne}>{tabTextOne}</TabsTrigger>
                                    <TabsTrigger className='w-full' value={tabTextTwo}>{tabTextTwo}</TabsTrigger>
                                </TabsList>
                                <TabsContent value={tabTextOne} className="flex flex-col gap-3">
                                    {firstTabContent && firstTabContent}
                                </TabsContent>
                                <TabsContent value={tabTextTwo}>
                                    {/* Content for the second tab */}
                                    {secondTabContent && secondTabContent}
                                </TabsContent>
                            </Tabs>
                        </div>
                        <ButtonGroup />
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomSelect;
