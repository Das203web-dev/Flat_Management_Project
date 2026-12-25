import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import slideImg1 from '../../../assets/images/bgImage/dhaka2.jpg';
import slideImg2 from '../../../assets/images/bgImage/dhaka4.jpg'
import { MdKeyboardArrowRight } from "react-icons/md";

const BannerSlide = () => {
    return (
        <div className='h-60 w-4/5 mx-auto my-20 relative rounded-md'>
            <div className='h-full w-full rounded-md absolute bg-gradient-to-r from-[#6633ff9f] z-10 to-[#6633ff4c] text-white space-y-5 flex flex-col justify-center p-5'>
                <h3 className='font-semibold text-3xl'>Lorem ipsum dolor sit amet.</h3>
                <h2 className='font-medium'>Lorem ipsum dolor sit amet.</h2>
                <button className='w-fit flex gap-0.5 items-center rounded-md text-[#6633ff] font-semibold bg-white px-5 py-2'>Visit now <MdKeyboardArrowRight className='text-2xl'></MdKeyboardArrowRight></button>
            </div>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: false,
                }}
                navigation={false}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper h-full rounded-md"
            >
                <SwiperSlide className='flex justify-center items-center h-full'>
                    <img className='w-full rounded-md object-cover h-full' src={slideImg1} alt="" />
                </SwiperSlide>
                <SwiperSlide className='flex justify-center items-center h-full'>
                    <img className='w-full rounded-md object-cover h-full' src={slideImg2} alt="" />
                </SwiperSlide>
            </Swiper>

        </div>
    );
};

export default BannerSlide;