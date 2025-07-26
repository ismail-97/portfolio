import profileImg from '../assets/photo.jpeg';
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from 'react-i18next';

const Intro = () => {
  const { theme } = useTheme();
  const buttonClass = theme === 'light' ? 'btn btn-dark' : 'btn btn-light';
  
  const { t } = useTranslation();


  return (
    <div className='
        text-capitalize
        d-flex
        flex-column-reverse flex-sm-row
        justify-content-between justify-content-lg-start
        gap-0 gap-lg-5
        my-4
        align-items-start align-items-sm-center'
      >
          <div className='text-start'>
              <h1 className='fw-bold '>{t('welcome')}, {t('I\'m')} Ismail Dewidar</h1>
              <p className='text-muted mt-3 mb-4'>{t('junior web developer')}</p>
              <a href="#projects" className={`${buttonClass} rounded-3`}>
                {t('view Projects')}
              </a>
          </div>
          <div className='mx-auto mx-lg-5 p-0 px-lg-5'>
              <img src={profileImg} className='profile-photo rounded-circle mb-4 mb-sm-0'></img>
          </div>
    </div>
  )
}

export default Intro