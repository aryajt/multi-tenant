import { TenantProject } from '@prisma/client';
import { AppError } from '../errors/AppError';
import { ProjectRepository } from '../repositories/project.repository';

export class ProjectService {
  private projectRepository: ProjectRepository;

  constructor() {
    this.projectRepository = new ProjectRepository();
  }

  async createProject(tenantId: string, createdById: string, name: string, description?: string): Promise<TenantProject> {
    return this.projectRepository.create({
      name,
      description,
      tenant: {
        connect: { id: tenantId },
      },
      createdBy: {
        connect: { id: createdById },
      },
    });
  }

  async getProjectById(id: string, tenantId: string): Promise<TenantProject> {
    const project = await this.projectRepository.findById(id, tenantId);

    if (!project) {
      throw AppError.notFound('Project not found', 'PROJECT_NOT_FOUND');
    }

    return project;
  }

  async getAllProjects(
    tenantId: string,
    page = 1,
    limit = 20
  ): Promise<{ projects: TenantProject[]; total: number; page: number; totalPages: number }> {
    const skip = (page - 1) * limit;
    const [projects, total] = await Promise.all([
      this.projectRepository.findAll(tenantId, skip, limit),
      this.projectRepository.count(tenantId),
    ]);

    return {
      projects,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async updateProject(id: string, tenantId: string, data: { name?: string; description?: string }): Promise<TenantProject> {
    // Verify project exists and belongs to tenant
    await this.getProjectById(id, tenantId);

    return this.projectRepository.update(id, tenantId, data);
  }

  async deleteProject(id: string, tenantId: string): Promise<void> {
    // Verify project exists and belongs to tenant
    await this.getProjectById(id, tenantId);

    await this.projectRepository.delete(id, tenantId);
  }
}
