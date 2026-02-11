import React from "react";
import HeaderNav from "../Home/Components/Header/HeaderNav";

const Developers = () => {
  return (
    <div class="font-[sans-serif] h-full sm:h-screen  bg-[#222831]">
      <HeaderNav />
      <div class="h-60 w-full bg-gradient-to-r from-yellow-300 via-red-500 to-purple-600"></div>

      <div class=" max-w-[900px] max-md:max-w-xl max-sm:max-w-sm mx-auto -mt-48 px-6 ">
        <h2 class="text-4xl max-md:text-3xl text-center font-extrabold text-white mb-12">
          Meet Our Professional Team
        </h2>

        <div class="grid md:grid-cols-2 sm:grid-cols-2 gap-8 md:gap-24 max-sm:justify-center text-center ">
          <div class="bg-white rounded-lg p-6 shadow-md hover:scale-105 transition-all duration-500">
            <div class="lg:min-h-[250px]">
              <img src="/hamza.png" class="w-full rounded-lg inline-block" />
            </div>

            <div class="mt-6">
              <h4 class="text-gray-800 text-lg font-bold">ELHIM Hamza</h4>
              <p class="text-sm text-gray-600 mt-1">
                Software Engineer and AI Specialist
              </p>

              <div class="space-x-4 mt-6">
                <a
                  href="https://www.linkedin.com/in/hamza-elhim/"
                  target="_blank"
                  class="w-7 h-7 inline-flex items-center justify-center rounded-full border-none outline-none  bg-gray-100 hover:bg-gray-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14px"
                    fill="#333"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M23.994 24v-.001H24v-8.802c0-4.306-.927-7.623-5.961-7.623-2.42 0-4.044 1.328-4.707 2.587h-.07V7.976H8.489v16.023h4.97v-7.934c0-2.089.396-4.109 2.983-4.109 2.549 0 2.587 2.384 2.587 4.243V24zM.396 7.977h4.976V24H.396zM2.882 0C1.291 0 0 1.291 0 2.882s1.291 2.909 2.882 2.909 2.882-1.318 2.882-2.909A2.884 2.884 0 0 0 2.882 0z"
                      data-original="#0077b5"
                    />
                  </svg>
                </a>
                <a
                  href="mailto:elhimhamza7@gmail.com"
                  class="w-7 h-7 inline-flex items-center justify-center rounded-full border-none outline-none bg-gray-100 hover:bg-gray-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14px"
                    fill="#333"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 13.06l-8.83-6.27A2.014 2.014 0 0 1 4.002 4h15.996c.69 0 1.303.362 1.831.79L12 13.06zM21.995 7.79l-10.53 7.68a2.992 2.992 0 0 1-3.14 0L2.005 7.79V20c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7.79z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/*==================== second devoper =============== */}

          <div class="bg-white rounded-lg p-6 shadow-md hover:scale-105 transition-all duration-500">
            <div class="lg:min-h-[250px]">
              <img src="/aymen.jpg" class="w-full rounded-lg inline-block" />
            </div>

            <div class="mt-6">
              <h4 class="text-gray-800 text-lg font-bold">ERRABEHY Aymane</h4>
              <p class="text-sm text-gray-600 mt-1">
                Junior Developer and AI Enthusiast
              </p>

              <div class="space-x-4 mt-6">
                <a
                  //   type="button"
                  href="https://www.linkedin.com/in/aymane-errabehy-/?profileId=ACoAADdPQ5IB423aKSJV0S7tIKDKDYkwS78tOws"
                  target="_blank"
                  class="w-7 h-7 inline-flex items-center justify-center rounded-full border-none outline-none  bg-gray-100 hover:bg-gray-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14px"
                    fill="#333"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M23.994 24v-.001H24v-8.802c0-4.306-.927-7.623-5.961-7.623-2.42 0-4.044 1.328-4.707 2.587h-.07V7.976H8.489v16.023h4.97v-7.934c0-2.089.396-4.109 2.983-4.109 2.549 0 2.587 2.384 2.587 4.243V24zM.396 7.977h4.976V24H.396zM2.882 0C1.291 0 0 1.291 0 2.882s1.291 2.909 2.882 2.909 2.882-1.318 2.882-2.909A2.884 2.884 0 0 0 2.882 0z"
                      data-original="#0077b5"
                    />
                  </svg>
                </a>
                <a
                  href="mailto:errabehyaymane@gmail.com"
                  class="w-7 h-7 inline-flex items-center justify-center rounded-full border-none outline-none bg-gray-100 hover:bg-gray-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14px"
                    fill="#333"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 13.06l-8.83-6.27A2.014 2.014 0 0 1 4.002 4h15.996c.69 0 1.303.362 1.831.79L12 13.06zM21.995 7.79l-10.53 7.68a2.992 2.992 0 0 1-3.14 0L2.005 7.79V20c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7.79z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Developers;
