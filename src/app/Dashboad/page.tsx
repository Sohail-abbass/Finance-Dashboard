
'use client'

import Header from "../components/header/page";
import Chart from "../components/chart/page";
import ExcelUploadTable from "../components/filegetter/page";
import SalesUploadButtons from "../components/salesgetter/page";
import Scatter from "../components/scatter/page";

const Dashboard = () => {
 
  

  return (
    <>

      <Header/>
      <ExcelUploadTable />
    
      <SalesUploadButtons/>
      <Chart />
      <Scatter/>


    </>

  )
}

export default Dashboard

