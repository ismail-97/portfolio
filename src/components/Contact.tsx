import 'bootstrap-icons/font/bootstrap-icons.css';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';

const links : { [key: string]: string} = {
    linkedin: "https://www.linkedin.com/in/ismail-dewidar",
    github: "https://github.com/ismail-97",
    email: "ismailkamaleldin@gmail.com",
}

const Contact = () => {
    const { t } = useTranslation();
    const { theme } = useTheme();
    const buttonClass = theme === 'light' ? 'btn btn-dark' : 'btn btn-light';
    
    return (
        <div className='text-start mt-4 pb-4 me-5 pe-5 text-capitalize' id="contact">
            <h1 className='fw-bold mb-4'>{t("contact")}</h1>
            <div className='d-flex'>
                <a href={`mailto:${links["email"]}` } className={`${buttonClass} rounded-3 me-5`}>
                    <i className="bi bi-envelope"></i>
                </a>
                <a href={links["linkedin"]} target='_blank' className={`${buttonClass} rounded-3 me-5 `}>
                    <i className="bi bi-linkedin"></i>
                </a>
                <a href={links["github"]} target='_blank' className={`${buttonClass} rounded-3`}>
                    <i className="bi bi-github "></i>
                </a>
            </div>
        </div>
  )
}

export default Contact