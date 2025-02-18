import { capitaliseFirstLetter } from "@/utilities";
import {
  Box,
  Collapse,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
} from "@mui/material";
import React from "react";
import { LabelType } from "@/types";
import BugLabel from "../common/BugLabel";
import { TransitionGroup } from "react-transition-group";
import DeleteIcon from "@mui/icons-material/Delete";

interface EditLabelProps {
  labels: LabelType[];
}

const EditLabels: React.FC<EditLabelProps> = ({ labels }) => {
  return (
    <List>
      <TransitionGroup>
        {labels.map((label, index) => (
          <Collapse key={index}>
            <ListItem
              secondaryAction={
                <IconButton edge="end" aria-label="delete">
                  <DeleteIcon />
                </IconButton>
              }
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ width: "100%", mr: 1 }}
              >
                <Box sx={{ width: "200px" }}>
                  <ListItemText
                    primary={capitaliseFirstLetter(label.value)}
                    secondary={label.description}
                  />
                </Box>
                <BugLabel label={label} />
              </Stack>
            </ListItem>
            <Divider variant="middle" component="li" />
          </Collapse>
        ))}
      </TransitionGroup>
    </List>
  );
};

export default EditLabels;
