import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";


const images = ["/img1.jpg", "/img2.jpg", "/img3.jpg"];

function LandingPage() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <>
     <section className="shadow-2xl relative w-full h-[55vh] md:h-[88vh] overflow-hidden">

      <Swiper
        modules={[Autoplay, Navigation]}
        effect="fade"
        navigation={true}
        slidesPerView={1}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full h-full"
      >
        <SwiperSlide>
          <img
            src="/Coffee2.webp"
            className="w-full h-full"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="/Coffee1.jpg"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>

          <SwiperSlide>
          <img
            src="/Coffee3.jpg"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
          <SwiperSlide>
          <img
            src="/Coffee4.webp"
            className="w-full h-full"
          />

          
        </SwiperSlide>

        
          <SwiperSlide>
          <img
            src="/Coffee5.jpg"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
          <SwiperSlide>
          <img
            src="/Coffee6.webp"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
          <SwiperSlide>
          <img
            src="/Coffee7.webp"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
          <SwiperSlide>
          <img
            src="/Coffee8.webp"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
        
          <SwiperSlide>
          <img
            src="/Coffee9.webp"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
        
          <SwiperSlide>
          <img
            src="/Coffee10.webp"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
        
          <SwiperSlide>
          <img
            src="/Coffee11.jpg"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
        
          <SwiperSlide>
          <img
            src="/Coffee12.png"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>

        
        
          <SwiperSlide>
          <img
            src="/Coffee13.webp"
            className="w-full h-full object-cover"
          />

          
        </SwiperSlide>


      </Swiper>

   

    </section>


<div className="flex flex-col items-center justify-center p-4 mt-11 w-1/2 mx-auto gap-9 mb-11">
  <h3 className="text-xl font-bold">Best Place To Buy Products</h3>

  <h1 className="text-4xl font-bold">Welcome To Apple E-Commerce</h1>
  <p className="max-w-lg">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui corporis soluta a ipsum, deserunt harum. Harum saepe error</p>

<Link to='/products'>
  <button className="text-white bg-gray-900 p-5 rounded-2xl cursor-pointer">Explore Our Products</button></Link>

</div>



      
    
</>

























  );
}

export default LandingPage;
