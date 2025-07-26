import { useTranslation } from 'react-i18next';

const Education = () => {
      const { t } = useTranslation();
  
  return (
    <div className='text-start mt-4 text-capitalize'>
          <h1 className='fw-bold mb-4'>{t("education")}</h1>
          <div className='d-flex gap-2  text-dark'>
            <div className='bg-light p-3 rounded-3'>{t("education details")}</div>
              <div className='bg-light p-3 rounded-3 text-center'>
                  <span className='d-none d-md-inline-block'>{t("sep")},</span> 2018 
                  <span> - </span>
                  <span className='d-none d-md-inline-block'>{t("jul")},</span> 2022
              </div>
              <div className='bg-light p-3 rounded-3 d-none d-sm-block'>
                  <span className='d-none d-md-inline-block'> {t("grade")}:</span>
                       {" "} 3.7 / 4.0
              </div>
          </div>

    </div>
  )
}

export default Education