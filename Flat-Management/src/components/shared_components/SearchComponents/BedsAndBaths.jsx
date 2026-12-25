const BedsAndBaths = () => {
    return (
        <div>
            <div className='w-full relative bg-background border rounded-md px-5 py-3 h-auto flex justify-between'>
                {selectedOption}
                <div className="" onClick={() => setSelectOpen(!selectOpen)}>
                    {!selectOpen ? <IoMdArrowDropup className="text-2xl"></IoMdArrowDropup> : <IoMdArrowDropdown className="text-2xl"></IoMdArrowDropdown>}
                </div>
                <div className={`flex bg-background rounded-md border pb-4 border-background shadow-lg shadow-black flex-col space-y-3 w-full min-w-fit px-5 ${selectOpen ? "block absolute top-16 left-7" : "hidden"}`}>
                    <div className="w-4 h-4 -top-2 left-1/2 -translate-x-1/2 transition-transform rotate-45 bg-background border-background absolute"></div>

                    <p className="font-semibold text-lg p-0">Purpose</p>
                    <div className=" gap-2 rounded-md">
                        <Tabs defaultValue={selectedOption} onValueChange={handleSelect} className="w-full h-full flex flex-col">
                            <TabsList className="grid w-full grid-cols-2 border border-blue-500">
                                <TabsTrigger className="w-full" value={tabTextOne}>{tabTextOne}</TabsTrigger>
                                <TabsTrigger className='w-full' value={tabTextTwo}>{tabTextTwo}</TabsTrigger>
                            </TabsList>
                            <TabsContent value={tabTextOne} className="flex flex-col gap-3">
                                <h1 className="font-semibold ">Completion Status</h1>
                                <div className="flex flex-wrap gap-3 w-full">
                                    <button className="px-2 py-1 bg-transparent rounded-md border border-[#6633ff]">All</button>
                                    <button className="px-2 py-1 bg-transparent rounded-md border border-[#6633ff]">Ready</button>
                                    <button className="px-2 py-1 bg-transparent rounded-md border border-[#6633ff]">Under Construction</button>
                                </div>
                            </TabsContent>
                            <TabsContent value={tabTextTwo}>
                            </TabsContent>
                        </Tabs>

                    </div>
                    <ButtonGroup></ButtonGroup>

                </div>

            </div>
        </div>
    );
    );
};

export default BedsAndBaths;