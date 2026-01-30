import React from 'react'
import Layout from '../Layouts/Layout'
import Hero from './Hero'
import PageStat from './PageStat'
import SellingPoint from './SellingPoint'
import CoreCommodities from './CoreCommodities'
import Optimize from './Optimize'

export default function Home() {
  return (
    <Layout>
        <Hero/>
        <PageStat/>
        <SellingPoint/>
        <CoreCommodities/>
        <Optimize/>
    </Layout>
  )
}

