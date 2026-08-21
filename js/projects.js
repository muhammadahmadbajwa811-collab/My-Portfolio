/*
  ============================================
  projects.js — projects listing page
  ============================================
  Renders the project cards from /data/projects.json.
  Only used on pages/projects.html
  ============================================
*/

import "./site.js";
import { renderProjects } from "./render.js";
import projects from "../data/projects.json";

renderProjects(projects);
