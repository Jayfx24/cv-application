import { ListItem, ItemList } from "../components/ListItems";

export default function TemplateTwo({ data }) {
  const { profile, skills, language, work, education } = data;

  return (
    <section className="template template--two">
      <div className="template--two-heading">
        <h1 className="name">{profile.firstName + " " + profile.lastName}</h1>
        <h2 className="job-title">{profile.jobTitle}</h2>
      </div>

      {profile && (
        <div className="template--two-contact">
          <h3>CONTACT</h3>
          <div className="hr-wrapper">
            <ItemList className="contact-list">
              {Object.keys(profile).map(
                (item, index) =>
                  ["telephone", "email", "address"].includes(item) && (
                    <ListItem
                      key={index}
                      className={item + " " + "contact-item row"}
                    >
                      <strong className={item}> {item}: </strong>
                      {profile[item]}
                    </ListItem>
                  )
              )}
            </ItemList>

            <hr />
          </div>
        </div>
      )}

      {work.length > 0 && (
        <div className="template--two-work">
          <h3>PROFESSIONAL EXPERIENCE</h3>
          <div className="hr-wrapper">
            <ItemList className="work-list main-list">
              {work.map((exp) => {
                const roles = exp.roles;
                const start = exp.startDate.split("-")[0];
                const end = exp.endDate.split("-")[0];
                return (
                  <ListItem className="work-item " key={exp.id}>
                    <div className="work-heading">
                      <div className="work-title">
                        <h4>{exp.company + " | " + start + " - " + end} </h4>
                        <h5>{exp.position}</h5>
                      </div>
                      {/* <p className="work-period">
                        {exp.startDate + "-" + exp.endDate}
                      </p> */}
                    </div>
                    <ItemList className="  role-list sub-list">
                      {roles.map((role, i) => (
                        <ListItem className="role-item" key={i}>
                          {role}
                        </ListItem>
                      ))}
                    </ItemList>
                  </ListItem>
                );
              })}
            </ItemList>
            <hr />
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="template--two-education">
          <h3>EDUCATION</h3>
          <div className="hr-wrapper">
            <ItemList className="education-list main-list">
              {education.map((edu, index) => {
                const start = edu.startDate.split("-")[0];
                const end = edu.endDate.split("-")[0];
                return (
                  <ListItem key={index}>
                    {" "}
                    <div className="education-heading">
                      <div className="education-title">
                        <h4>{edu.school + " | " + start + " - " + end}</h4>
                        <h5>{edu.degree}</h5>
                      </div>
                    </div>
                  </ListItem>
                );
              })}
            </ItemList>
            <hr />
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="template--two-skills">
          <h3>SKILLS</h3>
          <div className="hr-wrapper">
            <ItemList className="skills-list main-list">
              {skills.map((skill) => {
                const tools = skill.tools ? skill.tools.split(",") : [];
                return (
                  <ListItem key={skill.id}>
                    <strong>{skill.name} </strong>
                    {tools.length > 0 && (
                      <ItemList className="tool-list sub-list">
                        {tools.map((tool, i) => (
                          <ListItem key={i} className="tool-item">
                            {tool.trim()}
                          </ListItem>
                        ))}
                      </ItemList>
                    )}
                  </ListItem>
                );
              })}
            </ItemList>
            <hr />
          </div>
        </div>
      )}

      {language.length > 0&& (
        <div className="template--two-language">
          <h3>Languages</h3>

          <div className="hr-wrapper">
            <ItemList className="language-list">
              {language &&
                language.map(({ language, proficiency }, index) => (
                  <ListItem key={index} className="language">
                    {language + " (" + proficiency + ")"}
                  </ListItem>
                ))}
            </ItemList>
            <hr />
          </div>
        </div>
      )}

      {profile.summary && (
        <div className="profile-summary">
          <h3>PROFILE</h3>
          <p>{profile.summary}</p>
        </div>
      )}
    </section>
  );
}
