import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const Register = () => {
  const { register } = useAuth();

  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    username: "",
    password: "",
  });

  const onChangeHandler = (e: any) => {
    const { value, name } = e.target;

    setUserInfo((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async () => {
    const userData = await register(userInfo);

    if (userData) {
      navigate("/chat");
    } else {
      console.error("There was an error registering");
    }
  };

  return (
    <Flex minH="100vh" align="center" justify="center" bg="#155263">
      <Box w="100%" maxW="400px" bg="white" p={8} rounded="xl">
        <Heading size="xl" mb={4} textAlign="center" fontWeight="bold">
          Create An Account Now
        </Heading>

        <Text mb={6} textAlign="center" color="gray.600">
          Register to continue
        </Text>

        <Stack gap={4}>
          <Input
            type="text"
            placeholder="Username"
            name="username"
            size="lg"
            bg="gray.100"
            _focus={{ bg: "white", borderColor: "blue.500" }}
            onChange={onChangeHandler}
          />

          <Input
            type="password"
            placeholder="Password"
            name="password"
            size="lg"
            bg="gray.100"
            _focus={{ bg: "white", borderColor: "blue.500" }}
            onChange={onChangeHandler}
          />

          <Button
            size="lg"
            backgroundColor="brand"
            color="black"
            rounded="md"
            fontWeight="medium"
            onClick={onSubmit}
          >
            Register
          </Button>
        </Stack>
      </Box>
    </Flex>
  );
};

export default Register;
