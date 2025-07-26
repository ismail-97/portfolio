import { useTranslation } from 'react-i18next'


interface Skillprops {
    skill: string
}

const Skill = (props: Skillprops) => {
  return (
    <div className='text-capitalize skill rounded-3 p-2'>{props.skill}</div>
  )
}

const Skills = () => {
  const { t } = useTranslation();

  const skills = ["react", "node.js","express.js", "typescript", "mongoDB", "postgreSQL", "docker", "REST", "bootstrap", "git"]
  return (
    <div className='text-start mt-4 text-capitalize' id="skills">
      <h1 className='fw-bold mb-4'>{t("skills")}</h1>
          <div className='d-flex gap-2 flex-wrap  text-dark'>
            {
              skills.map(skill => (
                <Skill key={skill} skill={skill} />
              ))
            }
          </div>

    </div>
  )
}



export default Skills