package net.cocotea.admin.api.system.model.po;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.Accessors;
import net.cocotea.admin.common.model.ApiPageDTO;
import org.sagacity.sqltoy.config.annotation.Column;
import org.sagacity.sqltoy.config.annotation.Entity;
import org.sagacity.sqltoy.config.annotation.Id;

import java.io.Serializable;
import java.math.BigInteger;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Accessors(chain = true)
@Entity(tableName="t_student",comment="学生表",pk_constraint="PRIMARY")
public class Student extends ApiPageDTO implements Serializable {

    /*编号*/
    @Id(strategy="generator",generator="org.sagacity.sqltoy.plugins.id.impl.SnowflakeIdGenerator")
    @Column(name="id",comment="编号",length=19L,type=java.sql.Types.BIGINT,nullable=false)
    private BigInteger id;
    /*学生姓名*/
    @Column(name="student_name",comment="学生姓名",length=128L,type=java.sql.Types.VARCHAR,nullable=false)
    private String studentName;
    /*班级名称*/
    @Column(name="class_name",comment="班级名称",length=128L,type=java.sql.Types.VARCHAR,nullable=false)
    private String className;
    /*性别*/
    @Column(name="gender",comment="性别",length=12L,type=java.sql.Types.VARCHAR,nullable=false)
    private String gender;
    /*生日*/
    @Column(name="birthday",comment="生日",length=32L,type=java.sql.Types.VARCHAR,nullable=false)
    private String birthday;
    /*成绩*/
    @Column(name="score",comment="成绩",length=32L,type=java.sql.Types.VARCHAR,nullable=false)
    private String score;
    /*课程*/
    @Column(name="course",comment="课程",length=64L,type=java.sql.Types.VARCHAR,nullable=false)
    private String course;



}
