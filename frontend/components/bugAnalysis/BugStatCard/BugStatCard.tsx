import {
  Box,
  Button,
  IconButton,
  Modal,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { BugType } from "@/types";
interface BugStatCardProps {
  bug: BugType;
}

const BugStatCard: React.FC<BugStatCardProps> = ({ bug }) => {
  const theme = useTheme();
  const [isStackTraceModalOpen, setIsStackTraceModalOpen] = useState(false);

  return (
    <Box
      py={1}
      px={2}
      sx={{ border: 1, borderRadius: "8px", borderColor: "grey.300" }}
    >
      <Modal
        open={isStackTraceModalOpen}
        onClose={() => setIsStackTraceModalOpen(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 700,
            bgcolor: "background.paper",
          }}
        >
          <Stack
            alignItems={"center"}
            px={2}
            py={2}
            direction="row"
            justifyContent={"space-between"}
          >
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Stack Trace
            </Typography>
            <IconButton
              aria-label="close"
              onClick={() => setIsStackTraceModalOpen(false)}
            >
              <CloseRoundedIcon />
            </IconButton>
          </Stack>
          <Box maxHeight={500} overflow={"scroll"} px={3} pb={2}>
            <Typography
              component={"span"}
              sx={{
                fontFamily: "Monospace",
                fontSize: 12,
                wordWrap: "break-word",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {bug.stackTrace
                ?.trim()
                .split("\n")
                .map((item, index) => {
                  return (
                    <p key={index}>
                      {item}
                      <br />
                    </p>
                  );
                })}
            </Typography>
          </Box>
        </Box>
      </Modal>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="button">
          Test #{bug.testId}
          {bug.testTitle ? `: ${bug.testTitle}` : ""}
        </Typography>
        {bug.stackTrace && (
          <Button size="small" onClick={() => setIsStackTraceModalOpen(true)}>
            View stack trace
          </Button>
        )}
      </Stack>
      <Stack direction="row" mt={1} spacing={3}>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            dbms
          </Typography>
          <Typography
            variant="body2"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
            overflow="hidden"
          >
            {bug.test.database.dbms}
          </Typography>
        </Stack>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            oracle
          </Typography>
          <Typography
            variant="body2"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
            overflow="hidden"
          >
            {bug.test.oracle}
          </Typography>
        </Stack>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            seed
          </Typography>
          <Typography
            variant="body2"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
            overflow="hidden"
          >
            {bug.test.randomSeed}
          </Typography>
        </Stack>
        <Stack flexBasis={"350px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            error
          </Typography>
          <Typography
            variant="body2"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
            overflow="hidden"
            fontStyle={"italic"}
          >
            {bug.stackTrace?.trim().slice(0, 80)}
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
};

export default BugStatCard;
