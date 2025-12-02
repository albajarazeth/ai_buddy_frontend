import { Box, Input, Flex, Button } from "@chakra-ui/react";
import { useState } from "react";
import { IoSend } from "react-icons/io5";
import { useAuth } from "../context/AuthContext";

function ChatInput() {
  const { sendMessage } = useAuth();
  const [message, setMessage] = useState("");

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
  };

  const onSubmit = async () => {
    if (!message.trim()) return;

    await sendMessage(message);

    setMessage("");
  };

  return (
    <Flex
      bg="white"
      borderRadius="full"
      p="3"
      pl="4"
      pr="3"
      align="center"
      border="1px solid"
      borderColor="gray.200"
      shadow="sm"
    >
      <Input
        value={message}
        border="none"
        placeholder="Start chatting..."
        fontSize="md"
        flex="1"
        focusRing="none"
        _focusVisible={{ outline: "none", borderColor: "transparent" }}
        onChange={onChangeHandler}
      />

      <Button
        colorPalette="brand"
        size="sm"
        borderRadius="full"
        p="2"
        onClick={onSubmit}
      >
        <IoSend size={18} />
      </Button>
    </Flex>
  );
}

export default ChatInput;
