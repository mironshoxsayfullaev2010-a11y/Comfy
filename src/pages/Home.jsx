import React from "react";
import Featured from "../components/Featured";

function Home() {
  return (
    <div className="container">
      <nav className="mt-[100px] flex">
        <div>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
            We are changing the way people shop
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore
            repellat explicabo enim soluta temporibus asperiores aut obcaecati
            perferendis porro nobis.
          </p>
          <button className="bg-blue-500 text-white py-[10px] px-[20px] rounded-[8px] mt-[20px] ">
            OUR PRODUCTS
          </button>
        </div>
        <div>
          <div className="carousel carousel-center rounded-box w-[450px]">
            <div className="carousel-item">
              <img
                src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp"
                alt="Pizza"
              />
            </div>
            <div className="carousel-item">
              <img
                src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp"
                alt="Pizza"
              />
            </div>
            <div className="carousel-item">
              <img
                src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp"
                alt="Pizza"
              />
            </div>
          </div>
        </div>
      </nav>
      <section className="container mt-[100px]">
        <h1 className="text-3xl font-medium tracking-wider capitalize">
          Feature card
        </h1>
        <Featured />
      </section>
    </div>
  );
}

export default Home;
