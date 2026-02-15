export interface ITeacherRepository {
  findByEmail(email: string): Promise<any>;
  save(teacher: any): Promise<any>;
  update(email: string, updateData: Partial<any>): Promise<any>;

  

}
