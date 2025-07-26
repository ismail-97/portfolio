import arvedImg from '../assets/arved.png';
import type { ProjectType } from '../types';
import { useTranslation } from 'react-i18next';

interface ProjectProps{
    project: ProjectType
}

const ProjectCard = (props: ProjectProps) => {

  const { t } = useTranslation();
  
  return (
      <div className="card p-4 pb-0 rounded-4">
        <h5 className="card-title mb-3">{t(props.project.title)}</h5>
        <p className="card-title mb-3">{t(props.project.description)}</p>
        <img src={arvedImg} className="card-img-top project-photo rounded-4" alt="..."></img>
          <div className="card-body px-0 d-flex flex-column flex-sm-row justify-content-between pb-0">
              <p>{props.project.tech.slice(0, props.project.tech.length).join(', ')}</p>
              <p>
                  <a href={props.project.github} target="_blank" className='link text-muted' >Github</a>
                   {" • "} 
                  <a href={props.project.demo} target="_blank" className='link text-muted text-capitalize' >{t("live")}</a>
              </p>
        </div>
    </div>
  )
}

export default ProjectCard