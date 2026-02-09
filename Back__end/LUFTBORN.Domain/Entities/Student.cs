namespace LUFTBORN.Domain.Entities
{
    public class Student
    {
        public Guid Id { get; set; }
        public string FullName { get; set; }
        public Guid DepartmentId { get; set; }
        public Department Department { get; set; }

        public Student() { }
        public Student(string fullName, Guid departmentId)
        {
            Id = Guid.NewGuid();
            FullName = fullName;
            DepartmentId = departmentId;
        }

        public void Update(string fullName, Guid departmentId)
        {
            FullName = fullName;
            DepartmentId = departmentId;
        }
    }
}
