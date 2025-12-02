import { Box, Flex, Heading } from "@chakra-ui/react";
import ChatInput from "../components/SendChat";
import ChatSidebar from "../components/ChatSidebar";
import { IoLogOut } from "react-icons/io5";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

function ChatPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogoutHandler = () => {
    logout();

    if (user === null) {
      navigate("/");
    }
  };

  return (
    <Flex minH="100vh" bg="#f2f2f2">
      <Box w="280px" bg="white" borderRight="1px solid #e5e5e5" p="20px">
        <Flex justify="space-between" alignItems="center">
          <Heading textAlign="center" size="2xl">
            AI Buddy
          </Heading>

          <Box cursor="pointer">
            <IoLogOut onClick={onLogoutHandler} size={40} />
          </Box>
        </Flex>
        <ChatSidebar />
      </Box>

      <Flex flex="1" direction="column" bg="#fafafa">
        <Box flex="1" overflowY="auto" p="20px" bg="">
        </Box>

        <Box p="20px">
          <ChatInput />
        </Box>
      </Flex>
    </Flex>
  );
}

export default ChatPage;
