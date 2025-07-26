import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Zoom, Autoplay  } from 'swiper/modules';
import challengeData from '../data/challenges.json';

import 'swiper/css';
import 'swiper/css/navigation';
import ChallengeCard from './ChallengeCard';
import { useTranslation } from 'react-i18next';


const Challenges = () => {

  const { t } = useTranslation();
  
  return (
    <div className='text-start mt-4' id="challenges">
        <h1 className='fw-bold text-capitalize'>{t("challenges")}</h1>
        <p>{t("challange description")}</p>
          <Swiper
              navigation
              modules={[Navigation, Zoom, Autoplay ]}
              loop={true}
              className="mySwiper mt-4 px-0 px-sm-5"
              slidesPerGroup={1}
              spaceBetween={20}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                0: {
                slidesPerView: 1,
                },
                900: {
                slidesPerView: 2,
                }
            }}
            >
                {challengeData.map(challenge => (
                    <div className='col-12 col-md-9 col-lg-6'>
                        <SwiperSlide  key={challenge.title} >
                            <ChallengeCard challenge={challenge} />
                        </SwiperSlide>
                    </div>                  
                ))}
          </Swiper>
      </div>
  )
}

export default Challenges