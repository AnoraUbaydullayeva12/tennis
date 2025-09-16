import React from 'react'

import BlockTwo from "../home/BlockTwo";
import BlockThree from "../home/BlockThree";
import BlockFour from "../home/BlockFour"
import BlockFive from "../home/BlockFive"
import Header from '../header/Header';
const HomePage = () => {
  return (
    <div>
        <Header/>
      <BlockTwo />
      <BlockThree />
      <BlockFour/>
      <BlockFive/>
    </div>
  )
}

export default HomePage