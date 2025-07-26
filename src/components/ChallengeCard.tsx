import type { ChallengeType } from '../types'
import redesignImg from '../assets/redesign.png';
import productListingImg from '../assets/productListing.png';
import restapiImg from '../assets/restapi.png';
import { useTranslation } from 'react-i18next';

const imageMap: { [key: string]: string} = {
    "redesign.png": redesignImg,
    "productListing.png": productListingImg,
    "restapi.png": restapiImg
}

interface ChallengeProps{
    challenge: ChallengeType
}


const ChallengeCard = (props: ChallengeProps) => {
  const { t } = useTranslation();
    
  return (
      <div className='text-center card rounded p-3'>
          <div className="
          
            d-flex 
            gap-3
            mb-2
            flex-column flex-sm-row
            text-start">
             <h3 className='fw-bold text-capitalize mb-0 fs-5'> {t(props.challenge.title)}</h3>
             <div className='mb-0 d-flex '>
                  <div className='pe-3'>
                      <a href={props.challenge.github} target="_blank" className='link text-muted' >Github</a>
                  </div>
                  {props.challenge.demo &&
                    <div className='col-'>
                        <a href={props.challenge.demo} target="_blank" className='link text-muted' >Demo</a>
                    </div>
                  }
              </div>
          </div>
          <p className="card-text text-start challange-text">{t(props.challenge.description)}</p>
          <img src={imageMap[props.challenge.img]} className='rounded-4 border mb-2 challange-img'></img>
      </div>
  )
}

export default ChallengeCard