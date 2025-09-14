// src/api/system/manager/sys-grade-api.ts
import request from '@/utils/request';
import type { AxiosPromise } from 'axios';

// 定义数据类型
export type GradeModel = {
  id: number;
  studentName: string;
  courseName: string;
  score: number;
  examDate: string;
  createTime: string;
  updateTime: string;
};

export type PageParam = {
  pageNo: number;
  pageSize: number;
  searchObject: {
    studentName: string;
    courseName: string;
  };
};

export type PageVO<T> = {
  pageNo: number;
  pageSize: number;
  total: number;
  records: T[];
};

export type CommunicationStatistics = {
  totalRecords: number;
  averageScore: number;
  highestScore: number;
  lowestScore: number;
};

export type CommunicationResponse = {
  code: number;
  message: string;
  data: GradeModel[];
  statistics: CommunicationStatistics;
};

/**
 * 分页查询成绩列表
 * @param params 查询参数
 */
export const listByPage = (params: PageParam): AxiosPromise<PageVO<GradeModel>> => {
  return request({
    url: '/system/grade/listByPage',
    method: 'get',
    params
  });
};

/**
 * 添加成绩
 * @param data 成绩数据
 */
export const addGrade = (data: GradeModel): AxiosPromise<GradeModel> => {
  return request({
    url: '/system/grade/add',
    method: 'post',
    data
  });
};

/**
 * 更新成绩
 * @param data 成绩数据
 */
export const updateGrade = (data: GradeModel): AxiosPromise<GradeModel> => {
  return request({
    url: '/system/grade/update',
    method: 'post',
    data
  });
};

/**
 * 批量删除成绩
 * @param ids 成绩ID列表
 */
export const deleteGrade = (ids: number[]): AxiosPromise<void> => {
  return request({
    url: '/system/grade/deleteBatch',
    method: 'post',
    data: ids
  });
};

/**
 * 成绩数据通信接口
 * @param data 成绩数据列表
 */
export const communicateGrade = (data: GradeModel[]): AxiosPromise<CommunicationResponse> => {
  return request({
    url: '/system/grade/communication',
    method: 'post',
    data
  });
};