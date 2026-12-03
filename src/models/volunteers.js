import db from './db.js'

const addVolunteer = async (userId, projectId) => {
    const query = `
        INSERT INTO project_volunteer (user_id, project_id)
        VALUES ($1, $2)
        ON CONFLICT (user_id, project_id) DO NOTHING
        RETURNING user_id, project_id;
    `;
    const queryParams = [userId, projectId];
    const result = await db.query(query, queryParams);
    return result.rows[0];
}

const removeVolunteer = async (userId, projectId) => {
    const query = `
        DELETE FROM project_volunteer
        WHERE user_id = $1 AND project_id = $2;
    `;
    const queryParams = [userId, projectId];
    await db.query(query, queryParams);
}

const isUserVolunteering = async (userId, projectId) => {
    const query = `
        SELECT 1
        FROM project_volunteer
        WHERE user_id = $1 AND project_id = $2;
    `;
    const queryParams = [userId, projectId];
    const result = await db.query(query, queryParams);
    return result.rows.length > 0;
}

const getProjectsByVolunteer = async (userId) => {
    const query = `
        SELECT project.project_id, project.title, project.description,
               project.location, project.project_date,
               project.organization_id,
               organization.name AS organization_name
        FROM public.project_volunteer
        JOIN public.project
          ON project_volunteer.project_id = project.project_id
        JOIN public.organization
          ON project.organization_id = organization.organization_id
        WHERE project_volunteer.user_id = $1
        ORDER BY project.project_date;
    `;
    const queryParams = [userId];
    const result = await db.query(query, queryParams);
    return result.rows;
}

export { addVolunteer, removeVolunteer, isUserVolunteering, getProjectsByVolunteer };