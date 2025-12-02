import { Flex, Box, Button, Stack, Text } from "@chakra-ui/react";

function ChatSidebar() {
  return (
    <Flex direction="column" p="20px" pt="30px" gap={6} height="100%" w="100%">
      <Button w="100%" borderRadius="20px" colorScheme="blue">
        New Chat
      </Button>

      <Stack gap={3}>
      </Stack>
    </Flex>
  );
}

export default ChatSidebar;
