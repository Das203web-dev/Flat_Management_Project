const ButtonGroup = () => {
    return (
        <div className="flex justify-center items-center gap-5">
            <button className='px-8 py-1.5 bg-transparent hover:bg-[#6633ff] hover:text-white font-semibold border border-[#6633ff] rounded-md'>Reset</button>
            <button className='px-8 py-1.5 bg-[#6633ff] font-semibold text-white hover:bg-transparent hover:text-black border border-[#6633ff] rounded-md'>Done</button>
        </div>
    );
};

export default ButtonGroup;