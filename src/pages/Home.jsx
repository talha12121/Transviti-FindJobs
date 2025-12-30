import {
  Grid,
  Box,
  Typography,
  Paper,
  Avatar,
  Divider,
  IconButton,
  InputBase,
  Button,
  Select,
  MenuItem,
  Chip,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { useState } from "react";

import { Images } from "../assets/images";
import Colors from "../assets/style/Colors";
import Card from "../components/Card";

const Home = () => {
  const [activeItem, setActiveItem] = useState(null);

  const jobsData = [
    {
      promoted: "Promoted",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "Promoted",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "Promoted",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "Promoted",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
  ];

  const recommendedAndLatestJobsData = [
    {
      promoted: "",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
    {
      promoted: "",
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      days: "1 day ago",
      totalApplicants: 22,
    },
  ];

  const renderJobSection = (title, linkText, data) => (
    <Paper
      elevation={0}
      sx={{
        overflow: "hidden",
        background: "transparent",
        my: 2,
        px: "0px !important",
      }}
    >
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Typography
          sx={{
            fontSize: { xs: 14, sm: 16, md: 18 },
            fontWeight: 500,
          }}
        >
          {title}
        </Typography>

        <Box
          component="span"
          sx={{
            color: Colors.primary,
            textDecoration: "underline",
            cursor: "pointer",
            fontSize: { xs: 12, sm: 13, md: 14 },
          }}
        >
          {linkText}
        </Box>
      </Box>

      <Paper elevation={0} sx={{ background: "transparent", mt: 1 }}>
        <Grid container spacing={2}>
          {data.map((job, index) => (
            <Grid key={index} size={{ xl: 3, lg: 4, md: 6, sm: 6, xs: 12 }}>
              <Card job={job} />
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Paper>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={2}>
        {/*  LEFT SIDE  */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ position: { md: "sticky" }, top: 30 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #eef2f7",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  height: 110,
                  backgroundImage: `url(${Images.profileBg})`,
                  backgroundSize: "cover",
                }}
              />

              <Box sx={{ display: "flex", justifyContent: "center", mt: -6 }}>
                <Avatar
                  src={Images.profile}
                  sx={{
                    width: 96,
                    height: 96,
                    border: "4px solid #fff",
                  }}
                />
              </Box>

              <Box sx={{ textAlign: "center", px: 2, py: 3 }}>
                <Typography fontWeight={600} fontSize={18}>
                  Albert Flores
                </Typography>
                <Typography fontSize={14} color={Colors.blackColor}>
                  Senior Product Designer | UI/UX
                </Typography>
                <Typography fontSize={14} color={Colors.greyColor}>
                  Clinton, Maryland
                </Typography>
              </Box>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #eef2f7",
                mt: 1,
              }}
            >
              {[
                ["Profile Visitors", 140],
                ["Resume Viewers", 20],
                ["My Jobs", 88],
              ].map(([label, value], i) => (
                <Box key={i}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      px: 2,
                      py: 1.5,
                    }}
                  >
                    <Typography fontSize={14}>{label}</Typography>
                    <Typography fontSize={14} color={Colors.primary}>
                      {value}
                    </Typography>
                  </Box>
                  {i !== 2 && <Divider />}
                </Box>
              ))}
            </Paper>

            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #eef2f7",
                mt: 1,
                p: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography fontSize={14} fontWeight={600}>
                    My calendar
                  </Typography>
                  <Typography fontSize={12} color={Colors.blackColor}>
                    Upcoming Interviews
                  </Typography>
                </Box>
                <IconButton size="small">
                  <KeyboardArrowDownIcon />
                </IconButton>
              </Box>
            </Paper>
          </Box>
        </Grid>

        {/*  RIGHT SIDE  */}
        <Grid size={{ xs: 12, md: 8 }}>
          {/* Search Bar */}
          <Paper
            elevation={0}
            sx={{
              pt: 1.5,
              px: "0px !important",
              background: "transparent",
            }}
          >
            <Box sx={{ mb: 3 }}>
              <Typography fontSize={22} fontWeight={550}>
                Find your dream Job,{" "}
                <Box component="span" sx={{ color: Colors.primary }}>
                  Albert!
                </Box>
              </Typography>
              <Typography fontSize={14} color={Colors.blackColor}>
                Explore the latest jobs and apply for the best opportunities
                available today!
              </Typography>
            </Box>

            <Paper
              elevation={0}
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: { xs: "wrap", md: "nowrap" },
                borderRadius: 2,
                px: { xs: 1, md: 2 },
                py: 1.5,
                gap: { xs: 1, md: 0 },
              }}
            >
              <InputBase
                placeholder="Job Title, Company, or Keywords"
                sx={{
                  flex: 1,
                  fontSize: 14,
                  minWidth: { xs: "100%", md: "auto" },
                }}
              />

              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  display: { xs: "none", md: "block" },
                  my: 2,
                  borderColor: "#E9ECEF",
                }}
              />

              <Select
                defaultValue=""
                displayEmpty
                IconComponent={KeyboardArrowDownRoundedIcon}
                sx={{
                  minWidth: { xs: "100%", md: 160 },
                  fontSize: 14,
                  fontFamily: '"Neue Haas Display", Arial, sans-serif',
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                }}
              >
                <MenuItem value="">Select Location</MenuItem>
                <MenuItem value="ny">New York</MenuItem>
                <MenuItem value="ca">California</MenuItem>
                <MenuItem value="tx">Texas</MenuItem>
              </Select>

              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  display: { xs: "none", md: "block" },
                  my: 2,
                  borderColor: "#E9ECEF",
                }}
              />

              <Select
                defaultValue=""
                displayEmpty
                IconComponent={KeyboardArrowDownRoundedIcon}
                sx={{
                  minWidth: { xs: "100%", md: 130 },
                  fontSize: 14,
                  fontFamily: '"Neue Haas Display", Arial, sans-serif',
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                }}
              >
                <MenuItem value="">Job Type</MenuItem>
                <MenuItem value="full">Full Time</MenuItem>
                <MenuItem value="part">Part Time</MenuItem>
                <MenuItem value="remote">Remote</MenuItem>
              </Select>

              <Button
                variant="contained"
                sx={{
                  ml: { xs: 0, md: 2 },
                  mt: { xs: 1, md: 0 },
                  width: { xs: "100%", md: "20%" },
                  textTransform: "none",
                  borderRadius: "8px",
                  fontSize: 13,
                  boxShadow: "none !important",
                  backgroundColor: Colors.primary,
                }}
              >
                <Box
                  component="img"
                  src={Images.searchIconWhite}
                  width="15px"
                  sx={{ mr: 1 }}
                />
                Search
              </Button>
            </Paper>

            <Box
              sx={{
                mt: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              <Typography
                fontSize={14}
                fontWeight={500}
                sx={{
                  fontFamily: '"Neue Haas Display", Arial, sans-serif',
                  color: Colors.navGreyColor,
                }}
              >
                Similar:
              </Typography>

              {["Frontend", "Backend", "Graphic Designer"].map(
                (item, index) => {
                  const isActive = activeItem === item;

                  return (
                    <Chip
                      key={index}
                      label={item}
                      clickable
                      onClick={() => setActiveItem(isActive ? null : item)}
                      size="small"
                      sx={{
                        fontSize: 12,
                        fontWeight: 500,
                        borderRadius: 1,
                        p: 2,
                        px: 1.5,
                        height: 28,
                        fontFamily: '"Neue Haas Display", Arial, sans-serif',
                        color: isActive ? "#ffffff" : "#667085",
                        backgroundColor: isActive
                          ? Colors.primary
                          : "transparent",
                        border: "1px solid",
                        borderColor: isActive ? Colors.primary : "#D0D5DD",
                        "&:hover": {
                          backgroundColor: isActive
                            ? Colors.primary
                            : "#F9FAFB",
                          borderColor: isActive ? Colors.primary : "#98A2B3",
                        },

                        "&.MuiChip-clickable:active": {
                          backgroundColor: "#DBEAFE",
                        },
                      }}
                    />
                  );
                }
              )}
            </Box>
          </Paper>
          <Divider
            sx={{
              mx: 3,
              mt: { xs: 2, sm: 2, md: 0 },
              borderColor: "#E9ECEF",
            }}
          />

          {renderJobSection("Featured Jobs", "See Featured Jobs", jobsData)}
          <Divider sx={{ my: 3 }} />
          {renderJobSection(
            "Recommended Jobs",
            "See Recommended Jobs",
            recommendedAndLatestJobsData
          )}
          <Divider sx={{ my: 3 }} />
          {renderJobSection(
            "Latest Jobs",
            "See Latest Jobs",
            recommendedAndLatestJobsData
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default Home;
