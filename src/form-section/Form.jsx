import Personal from "./Personal";
import Education from "./Education";
import WorkExperience from "./Work";
import Skills from "./Skills";
import Language from "./Language";

function Form({
  info,
  step,
  handleSave,
  currentCategory,
}) {
 

  
  return (
    <form className="form">
      <div className="category">
        <h2>{currentCategory.toUpperCase()}</h2>
      </div>
      {step === 0 && (
        <Personal profile={info.profile} handleSave={handleSave} currentCategory={currentCategory} />
      )}

      {step === 1 && (
        <Education education={info.education} handleSave={handleSave} />
      )}
      {step === 2 && (
        <WorkExperience work={info.work} handleSave={handleSave} />
      )}
      {step === 3 && <Skills skills={info.skills} handleSave={handleSave} />}

      {step === 4 && (
        <Language language={info.language} handleSave={handleSave} />
      )}

      
    </form>
  );
}

// function

export default Form;
