import React from 'react'
import './App.css'
import { Button, HStack } from "@chakra-ui/react"
import { RiMailLine, RiArrowRightLine } from "react-icons/ri"
import axios from "axios";

const App = () => {
  const callAPI = async() => {
    const res = await axios.get("http://localhost:8000/", {withCredentials: true})
    console.log(res.data);
  }
  return (
    <HStack spacing={4}>
      <Button colorScheme="teal" variant="outline" onClick={callAPI}>
        Call us <RiArrowRightLine />
      </Button>
    </HStack>
  )
}

export default App
