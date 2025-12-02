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
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    username: "",
    password: "",
  });

  const navigateToRegister = () => {
    navigate("/register");
  };

  const onChangeHandler = (e: any) => {
    const { value, name } = e.target;

    setUserInfo((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async () => {
    const userData = await login(userInfo);

    if (userData) {
      navigate("/chat");
    } else {
      console.error("There was an error logging in");
    }
  };

  return (
    <Flex minH="100vh" align="center" justify="center" bg="#155263">
      <Box w="100%" maxW="400px" bg="white" p={8} rounded="xl" shadow="lg">
        <Heading size="xl" mb={4} textAlign="center" fontWeight="bold">
          Welcome back
        </Heading>

        <Text mb={6} textAlign="center" color="gray.600">
          Log in to continue
        </Text>

        <Stack gap={4}>
          <Input
            type="text"
            placeholder="Username"
            size="lg"
            bg="gray.100"
            name="username"
            _focus={{ bg: "white", borderColor: "blue.500" }}
            onChange={onChangeHandler}
          />

          <Input
            type="password"
            placeholder="Password"
            size="lg"
            bg="gray.100"
            _focus={{ bg: "white", borderColor: "blue.500" }}
            name="password"
            onChange={onChangeHandler}
          />

          <Button
            size="lg"
            backgroundColor="brand"
            color="black"
            rounded="md"
            fontWeight="medium"
            onClick={onSubmitHandler}
          >
            Log In
          </Button>
        </Stack>

        <Text
          onClick={navigateToRegister}
          mt={6}
          textAlign="center"
          color="gray.600"
        >
          Don't have an account?{" "}
          <Text
            onClick={navigateToRegister}
            as="span"
            color="blue.600"
            fontWeight="medium"
            cursor="pointer"
          >
            Sign up
          </Text>
        </Text>
      </Box>
    </Flex>
  );
}

export default Login;
