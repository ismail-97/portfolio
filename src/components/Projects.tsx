import ProjectCard from './ProjectCard'
import projectData from '../data/projects.json';
import { useTranslation } from 'react-i18next';

const Projects = () => {

  const { t } = useTranslation();
  
  return (
      <div className='text-start mt-4' id="projects">
          <h1 className='fw-bold mb-4 text-capitalize'>{t("projects")}</h1>
          <div className='row g-4'>
              {projectData.map(project => (
                <div  key={project.title}  className='col-12 col-md-9 col-lg-6'>
                  <ProjectCard project={project} />
                </div>                  
              ))}
          </div>

      </div>
  )
}

export default Projects