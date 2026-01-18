import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import editor from "../../Assets/Projects/codeEditor.jpeg";
import chatify from "../../Assets/Projects/chatify.jpg";
import bitsOfCode from "../../Assets/Projects/blog.jpg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Cartoon"
              description="A website takes you on a journey through the realm of cartoons, offering a visual feast of high-quality animation and a design that adapts seamlessly to any device.designed with a user-friendly interface that ensures a delightful browsing experience."
              ghLink="https://github.com/nada-elasasy"
              demoLink="https://nada-elasasy.github.io/cartoon/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="AITech"
              description="Developed a modern AI company landing page with a professional blue-themed UI."
              ghLink="https://github.com/nada-elasasy"
              demoLink="https://nada-elasasy.github.io/AiTech/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Repiit"
              description="Developed a modern e-commerce website interface with a clean and minimal layout to buy mobile and electorincs"
              ghLink="https://github.com/nada-elasasy"
              demoLink="https://nada-elasasy.github.io/E_commerce/"
            />
          </Col>

      
         
          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
