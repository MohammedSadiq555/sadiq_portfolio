import React, { useEffect, useState } from "react";

/* =========================================================
   SKILLS APIs
   ========================================================= */

const SKILLS_GET_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/Skillsget/Skillsget";

const SKILLS_CREATE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/Skillsget/SkillsCreate";

const SKILLS_UPDATE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/Skillsget/SkillsUpdate";

const SKILLS_DELETE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/Skillsget/SkillDelete";


/* =========================================================
   PROJECT APIs
   ========================================================= */

const PROJECT_GET_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/ProjectsAPI/getProject";

const PROJECT_CREATE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/ProjectsAPI/CreateProject";

const PROJECT_UPDATE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/ProjectsAPI/UpdateProject";

const PROJECT_DELETE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/ProjectsAPI/DeleteProject";


/* =========================================================
   EXPERIENCE APIs
   ========================================================= */

const EXPERIENCE_GET_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/ExperienceAPI/getExperience";

const EXPERIENCE_CREATE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/ExperienceAPI/AddExperience";

const EXPERIENCE_UPDATE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/ExperienceAPI/UpdateExperience";

const EXPERIENCE_DELETE_API =
  "https://personal-zld4pieb.outsystemscloud.com/SadiqPortfolio/rest/ExperienceAPI/DeleteExperience";


/* =========================================================
   ADMIN
   ========================================================= */

export default function Admin() {

  /* =======================================================
     GENERAL & UI RESPONSIVE STATES
     ======================================================= */

  const [activeTab, setActiveTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  /* =======================================================
     SKILLS
     ======================================================= */

  const [skills, setSkills] = useState([]);
  const [skillsLoading, setSkillsLoading] = useState(false);
  const [skillsError, setSkillsError] = useState("");


  /* =======================================================
     ADD SKILL
     ======================================================= */

  const [showAddSkill, setShowAddSkill] = useState(false);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillImage, setNewSkillImage] = useState("");
  const [addingSkill, setAddingSkill] = useState(false);


  /* =======================================================
     EDIT SKILL
     ======================================================= */

  const [selectedSkill, setSelectedSkill] = useState(null);
  const [editSkillName, setEditSkillName] = useState("");
  const [editSkillImage, setEditSkillImage] = useState("");
  const [updatingSkill, setUpdatingSkill] = useState(false);
  const [deletingSkill, setDeletingSkill] = useState(false);
