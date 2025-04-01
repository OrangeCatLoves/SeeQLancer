import { capitaliseFirstLetter } from "@/utilities/utilities";
import {
  Box,
  Collapse,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { LabelType } from "@/types";
import BugLabel from "../../../common/BugLabel/BugLabel";
import { TransitionGroup } from "react-transition-group";
import DeleteIcon from "@mui/icons-material/Delete";
import theme from "@/theme";

interface EditLabelProps {
  labels: LabelType[];
  handleDeleteLabel: (labelId: number) => void;
}

const EditLabels: React.FC<EditLabelProps> = ({
  labels,
  handleDeleteLabel,
}) => {
  return (
    <List sx={{ maxHeight: "340px", overflow: "scroll" }}>
      {labels.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "224px",
          }}
        >
          <Typography variant="body1" color={theme.palette.text.secondary}>
            No labels yet
          </Typography>
        </Box>
      ) : (
        <TransitionGroup>
          {labels.map((label, index) => (
            <Collapse key={index}>
              <ListItem
                secondaryAction={
                  <IconButton
                    edge="end"
                    aria-label="delete"
                    sx={{ mr: 0 }}
                    onClick={() => handleDeleteLabel(label.labelId)}
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ width: "100%", mr: 2 }}
                >
                  <Box
                    sx={{
                      width: "200px",
                    }}
                  >
                    <ListItemText
                      slotProps={{
                        primary: {
                          sx: {
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                          },
                        },
                        secondary: {
                          sx: {
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            display: "-webkit-box",
                            WebkitBoxOrient: "vertical",
                            WebkitLineClamp: 2,
                          },
                        },
                      }}
                      primary={capitaliseFirstLetter(label.value)}
                      secondary={label.description}
                    />
                  </Box>
                  <Box
                    sx={{
                      width: "120px",
                    }}
                  >
                    <BugLabel label={label} />
                  </Box>
                </Stack>
              </ListItem>
              <Divider variant="middle" component="li" />
            </Collapse>
          ))}
        </TransitionGroup>
      )}
    </List>
  );
};

export default EditLabels;
