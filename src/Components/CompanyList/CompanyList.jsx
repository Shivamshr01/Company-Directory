import React, { useEffect, useState } from 'react';
import { Table } from 'antd';
import { companies } from '../../data/companies';
import { FilterOutlined } from '@ant-design/icons';
import '../CompanyList/CompanyList.css';
export const CompanyList = () => {
const[data,setData] = useState([]);
useEffect(()=>{
  setData(companies)
},[]);

    const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    filters: [
      {
        text: 'Google',
        value: 'Google',
      },
      {
        text: 'Infosys',
        value: 'Infosys',
      },
      {
        text: 'Tesla',
        value: 'TCS',
      },
    ],
     filterIcon: (filtered) => (
    <FilterOutlined style={{color:  'white' ,fontSize: "22px" }} />
  ),
    filterMode: 'tree',
    filterSearch: true,
    onFilter: (value, record) => record.name.startsWith(value),
  },
  {
    title: 'Location',
    dataIndex: 'location',
    filters:[
      {
        text:"USA",
        value:"USA"
      },
      {
        text:"India",
        value:"India"
      },
      
    ],
    filterIcon: (filtered) => (
     <FilterOutlined style={{color:  'white' ,fontSize: "22px" }} />
  ),
    filterSearch: true,
    onFilter: (value, record) => record.location.startsWith(value),
  },
  {
    title: 'Industry',
    dataIndex: 'industry',
    filters: [
      {
        text: 'Tech',
        value: 'Tech',
      },
      {
        text: 'IT Services',
        value: 'IT Services',
      },
      {
        text: 'Automobile',
        value: 'Automobile',
      },
    ],
    filterIcon: (filtered) => (
     <FilterOutlined style={{color:  'white' ,fontSize: "22px" }} />
  ),
    onFilter: (value, record) => record.industry.startsWith(value),
    filterSearch: true,
  },
];
  return (
    <div className='company-list-container'>
        <h1>List of Companies</h1>
        <Table columns={columns} dataSource={data} rowKey={(record) => record.name} />
    </div>
  )
}
