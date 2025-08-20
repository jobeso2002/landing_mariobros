import { useState } from "react";
import logo from "./assets/images/logo.png";
import hero from "./assets/images/hero.jpg";
import video1 from "./assets/videos/video01.mp4";
import video2 from "./assets/videos/video02.mp4";
import coin from "./assets/images/coin.gif";
import actividad1 from "./assets/images/activity_img3.png";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  return (
    <div className="w-[1920px] xsm:w-full mx-auto">
      <nav className="bg-gray-800 flex justify-between lg:justify-start items-center">
        <div className="logo p-2 w-1/6">
          <img src={logo} width="100" alt="logo" />
        </div>
        <div className="links lg:block hidden w-1/6 md:w-4/6">
          <ul className="flex menu items-center justify-center gap-5">
            <li>
              <a href="#" className="link">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="link">
                Jugar Juntos
              </a>
            </li>
            <li>
              <a href="#" className="link">
                Explorar
              </a>
            </li>
            <li>
              <a
                href="#"
                className="border-4 border-yellow-400 text-white font-bold p-2 rounded-full align-middle transition duration-500 hover:bg-white hover:text-black"
              >
                Furia Del Navegador
              </a>
            </li>
            <li>
              <a
                href="#"
                className="rounded-full bg-red-500 text-white font-bold px-4 py-3 hover:bg-white hover:text-black transition duration-500"
              >
                Comprar Ahora
              </a>
            </li>
          </ul>
        </div>

        {/* menu movil */}
        <div className="block lg:hidden w-1/6 lg:w-4/6">
          <button onClick={toggleMobileMenu} className="link" id="mobile-menu">
            Menu
          </button>
          <ul
            className={`mobile-links w-full absolute z-50 left-0 text-center bg-gray-800 ${
              mobileMenuOpen ? "" : "hidden"
            }`}
          >
            <li>
              <a href="#" className="link">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="link">
                Jugar Juntos
              </a>
            </li>
            <li>
              <a href="#" className="link">
                Explorar
              </a>
            </li>
            <li>
              <a
                href="#"
                className="my-4 inline-block border-4 border-yellow-400 text-white font-bold p-2 rounded-full align-middle transition duration-500 hover:bg-white hover:text-black"
              >
                Furia Del Navegador
              </a>
            </li>
            <li>
              <a
                href="#"
                className="my-4 inline-block rounded-full bg-red-500 text-white font-bold px-4 py-3 hover:bg-white hover:text-black transition duration-500"
              >
                Comprar Ahora
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <section className="header">
        <img src={hero} alt="hero" />
      </section>

      <section>
        <div className="bg-wave-pattern h-6 bg-repeat-x relative -top-2"></div>
        <div className="bg-wave-pattern-dots text-center p-4 flex md:flex-row flex-col gap-3 justify-center">
          <a
            href="#"
            className="inline-block py-3 px-16 bg-black text-white font-bold border-transparent border-8 text-2xl rounded-3xl hover:border-gray-200 hover:bg-white hover:text-black transition duration-200"
          >
            Comprar Ahora
          </a>
          <a
            href="#"
            className="inline-block py-3 px-16 bg-red-500 text-white font-bold border-transparent border-8 text-2xl rounded-3xl hover:border-gray-200 hover:bg-white hover:text-black transition duration-200"
          >
            Ver Trailer
          </a>
        </div>
        <div className="bg-wave-pattern bg-repeat-x h-6 relative top-2"></div>
      </section>

      <section className="bg-pattern-characters-red py-28">
        <div className="lg:container 2xl:w-3/5 mx-auto md:flex gap-5 md:w-full p-3">
          <div className="left bg-character-mario bg-no-repeat bg-contain bg-top w-5/6 md:w-1/2 pt-52 mx-auto">
            <div className="card text-center bg-white 2xl:w-5/6 mx-auto mt-72 rounded-2xl overflow-hidden xl:w-4/5">
              <div className="cover bg-black">
                <video src={video1} autoPlay loop muted></video>
              </div>
              <div className="content bg-wave-pattern bg-repeat-x relative -top-3">
                <h3 className="font-black text-4xl py-10">Jugar Juntos</h3>
                <p className="text-xl">Jugar en familia y amigos</p>
                <a
                  href="#"
                  className="xl:text-2xl my-4 inline-block py-2 px-16 bg-red-500 text-white font-black border-transparent border-8 rounded-3xl hover:border-gray-200 hover:bg-white hover:text-black transition duration-200 group"
                >
                  Ver trailer
                  <span className="w-4 h-4 inline-block border-yellow-300 border-solid border-t-[5px] border-r-[5px] transition-all transform rotate-45 group-hover:border-red-500 xl:group-hover:ml-4"></span>
                </a>
              </div>
              <div className="dots flex justify-between p-4">
                <div className="dot h-3 w-3 bg-blue-600 rounded-full"></div>
                <div className="dot h-3 w-3 bg-blue-600 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="right w-5/6 md:w-1/2 text-center mx-auto">
            <h2 className="font-black text-white text-6xl py-8">
              Ya Disponible
            </h2>

            <p className="font-bold text-white text-2xl mx-auto py-10 w-4/5">
              Uno de los mejores juegos de Mario...
            </p>

            <p className="font-black text-white text-4xl mx-auto py-10 w-4/5">
              Juntos para una aventura adorable!
            </p>
            <p className="text-white text-center w-4/5 mx-auto">
              Bowser está de nuevo con sus trucos antiguos y solo Mario y sus
              amigos pueden salvar el día! Utiliza los power-ups como el Super
              Bell, que otorga habilidades felinas como escalada y arranque,
              para superar a Bowser y sus minions.
            </p>

            <div className="card text-center bg-white 2xl:w-5/6 mx-auto mt-16 rounded-2xl overflow-hidden xl:w-4/5">
              <div className="cover bg-black">
                <video src={video2} autoPlay loop muted></video>
              </div>
              <div className="content bg-wave-pattern bg-repeat-x relative -top-3">
                <h3 className="font-black text-4xl py-8">Explorar</h3>
                <p className="text-xl">Explora algunos lugares populares.</p>
                <a
                  href="#"
                  className="xl:text-2xl my-4 inline-block py-2 px-16 bg-red-500 text-white font-black border-transparent border-8 rounded-3xl hover:border-gray-200 hover:bg-white hover:text-black transition duration-200 group"
                >
                  Ver trailer
                  <span className="w-4 h-4 inline-block border-yellow-300 border-solid border-t-[5px] border-r-[5px] transition-all transform rotate-45 group-hover:border-red-500 xl:group-hover:ml-4"></span>
                </a>
              </div>

              <div className="dots flex justify-between p-4">
                <div className="dot h-3 w-3 bg-blue-600 rounded-full"></div>
                <div className="dot h-3 w-3 bg-blue-600 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer text-center flex justify-center gap-9 pt-10">
          <img
            src={coin}
            alt=""
            className="w-[50px] h-[50px] sm:w-[80px] sm:h-[80px]"
          />
          <img
            src={coin}
            alt=""
            className="w-[50px] h-[50px] sm:w-[80px] sm:h-[80px]"
          />
          <img
            src={coin}
            alt=""
            className="w-[50px] h-[50px] sm:w-[80px] sm:h-[80px]"
          />
          <img
            src={coin}
            alt=""
            className="w-[50px] h-[50px] sm:w-[80px] sm:h-[80px] hidden sm:block"
          />
          <img
            src={coin}
            alt=""
            className="w-[50px] h-[50px] sm:w-[80px] sm:h-[80px] hidden sm:block"
          />
          <img
            src={coin}
            alt=""
            className="w-[50px] h-[50px] sm:w-[80px] sm:h-[80px] hidden sm:block"
          />
        </div>
      </section>

      <section className="bg-yellow-dots">
        <div className="bg-wave-pink bg-repeat-x h-6 relative -top-4"></div>
        <div className="xsm:w-full sm:container w-2/3 mx-auto md:flex justify-center items-center text-center py-6">
          <div className="left xl:w-1/3 lg:w-1/2 p-5">
            <h3 className="text-yellow-900 font-black  xsm:text-3xl sm:text-4xl">
              Gato <br /> Transformación
              <br /> Centrado
            </h3>

            <p className="py-4 text-xl">
              No somos gatitos—transforma en un nuevo gatito!
            </p>
            <p>
              <a
                href="#"
                className="xl:text-2xl my-4 inline-block py-2 px-16 bg-red-500 text-white font-black border-transparent border-8 rounded-3xl hover:border-gray-200 hover:bg-white hover:text-black transition duration-200 group"
              >
                Meow!
                <span className="w-4 h-4 inline-block border-yellow-300 border-solid border-t-[5px] border-r-[5px] transition-all transform rotate-45 group-hover:border-red-500 xl:group-hover:ml-4"></span>
              </a>
            </p>
          </div>

          <div className="right xl:w-1/3 lg:w-1/2">
            <img src={actividad1} className="md:w-full" alt="" />
          </div>
        </div>
      </section>

      <section className="bg-black">
        <div className="bg-wave-pattern bg-repeat-x h-6 relative -top-4"></div>

        <div className="container mx-auto text-center py-10 w-2/3">
          <div className="pb-5">
            <a
              href="#"
              className="xl:text-2xl my-4 inline-block py-2 px-16 bg-red-500 text-white font-black border-transparent border-8 rounded-3xl hover:border-gray-200 hover:bg-white hover:text-black transition duration-200 group"
            >
              Soporte al cliente
              <span className="w-4 h-4 inline-block border-yellow-300 border-solid border-t-[5px] border-r-[5px] transition-all transform rotate-45 group-hover:border-red-500 xl:group-hover:ml-4"></span>
            </a>
          </div>

          <div className="text-white">
            <p className="py-2">
              *Juegos adicionales, sistemas y/o accesorios pueden ser requeridos
              para el modo multijugador
            </p>

            <p className="py-2">
              ** Miembro de Nintendo Switch Online (vendido por separado) y
              Cuenta de Nintendo requerida para las funciones en línea. No
              disponible en todos los países. Acceso a Internet requerido para
              las funciones en línea. Se requiere una Cuenta de Nintendo para
              recibir y canjear puntos de My Nintendo. Términos y condiciones
              aplicables. nintendo.com/switch-online.{" "}
            </p>

            <p className="py-2">
              Juegos, sistemas, algunos accesorios y amiibo vendidos por
              separado. Visita amiibo.com para detalles sobre la funcionalidad
              de amiibo.{" "}
            </p>

            <p className="py-2">
              Nintendo Switch Lite juega todos los juegos que soportan el modo
              portátil.
            </p>

            <p className="py-2">
              ©2013-2021 Nintendo. Super Mario y Nintendo Switch son marcas
              registradas de Nintendo.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
