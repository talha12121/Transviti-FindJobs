import { Box, Typography, Button, IconButton } from "@mui/material";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Colors from "../assets/style/Colors";
import { Images } from "../assets/images";
import { useState } from "react";


const JobCard = ({ job }) => {
  const [saved, setSaved] = useState(false);
  return (
    <Box
      sx={{
        border: "1px solid #E1E1E1",
        borderRadius: "10px",
        fontFamily: '"Neue Haas Display", Arial, sans-serif !important',

        position: "relative",
        background: "white",
      }}
    >
      <Box sx={{ p: 3, py: 0.8, pb: 1.5 }}>
        <Typography
          variant="caption"
          fontWeight={600}
          
          sx={{ mb: 1, fontFamily: '"Neue Haas Display", Arial, sans-serif',color:Colors.blackColor }}
        >
          {job?.promoted}
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 1,
            alignItems: "center",
            mt: !job?.promoted ? "5px" : 0,
          }}
        >
          <Box
            sx={{
              backgroundColor: "#FAFAFA",
              borderRadius: "10px",
              width: "38px",
              height: "38px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box component={"img"} src={Images.teamsLogo} width={"19px"}></Box>
          </Box>
          <Box sx={{ display: "block" }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 500,
                fontSize: 14,
                color:Colors.blackColor,
                fontFamily: '"Neue Haas Display", Arial, sans-serif !important',
              }}
            >
              {job?.title}
            </Typography>
            <Typography
              variant="body2"
             
              sx={{ mb: 1, fontSize: 12 ,color:Colors.blackColor }}
            >
              {job?.company}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
          <LocationOnIcon
            sx={{ fontSize: 16, mr: 0.5, color: Colors.greyColor }}
          />
          <Typography
            variant="body2"
            sx={{ fontSize: "12px" }}
            color={Colors.greyColor}
          >
            {job?.location}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <AccessTimeIcon
            sx={{ fontSize: 16, mr: 0.5, color: Colors.greyColor }}
          />
          <Typography
            variant="body2"
            sx={{ fontSize: "12px" }}
            color={Colors.greyColor}
          >
            {job?.days} |{" "}
            <span style={{ color: Colors.primary }}>
              {job?.totalApplicants} applicants
            </span>
          </Typography>
        </Box>

        <Box sx={{ display: "flex",gap:2, justifyContent: "center" }}>
          <Button
            variant="contained"
            sx={{
              bgcolor: Colors.primary,
              textTransform: "capitalize",
              borderRadius: 2,
            }}
            fullWidth
          >
            Apply Now
          </Button>

        <IconButton size="small" onClick={() => setSaved(!saved)}>
      {saved ? (
        <BookmarkIcon sx={{ fontSize: 32, color: Colors.primary }} />
      ) : (
        <BookmarkBorderIcon sx={{ fontSize: 32, color: "#aaaaaa" }} />
      )}
    </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default JobCard;
