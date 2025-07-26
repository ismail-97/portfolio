import { useTranslation } from 'react-i18next';

const About = () => {
    const { t } = useTranslation();
  
  return (
    <div className='text-start mt-4' id="about">
          {/* <h1 className='fw-bold mb-4 text-capitalize'>{t("about")}</h1> */}
          <p> {t("about paragraph")}</p>
    </div>
  )
}

export default About