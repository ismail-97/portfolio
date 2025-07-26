import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <div className='footer bg-dark rounded'>
      {t("footer")}
    </div>
  )
}

export default Footer