import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { useContext } from "react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { useDispatch, useSelector } from "react-redux";
import { update } from "../managment/ProductManag";

// ================================ MUI ========================================
import productcontext from "../Contexts/ProductContext";
import ButtonCart from "../Components/Buttons/ButtonCart";
import ButtonWishList from "../Components/Buttons/ButtonWishList";

export default function Swipper() {
  const Dispatch = useDispatch();

  const Products = useContext(productcontext);

  return (
    <Swiper
      slidesPerView={4}
      spaceBetween={30}
      freeMode={true}
      breakpoints={{
        0: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 4,
        },
      }}
      modules={[FreeMode, Pagination]}
      className="mySwiper"
    >
      {Products.slice(0, 8).map((item) => (
        <SwiperSlide
          key={item.id}
          className="product-item"
          sx={{
            position: "relative",
            width: "50%",
            cursor: "pointer",
            color: "black",
          }}
          onClick={() => {
            Dispatch(update(item));
          }}
        >
          <Link to="/ProductDetails">
            <div className="image-container">
              <img
                src={item.img1}
                style={{ width: "100%", transition: "0.3s" }}
                className="default-img"
              />
              <img
                src={item.img2}
                style={{ width: "100%", transition: "0.3s" }}
                className="hover-img"
              />
            </div>
          </Link>
          <div className="wish-cart">
            <ButtonCart product={item} />
            <ButtonWishList product={item} />
          </div>
          <p>
            <b>{item.price}</b>
          </p>
          <p>
            <b>{item.name}</b>
          </p>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
