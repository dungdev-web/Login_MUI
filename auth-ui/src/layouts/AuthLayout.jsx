import { Box, Paper, Container, Fade, Zoom } from "@mui/material";

export default function AuthLayout({ children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        
        // Animated Background Orbs
        "&::before": {
          content: '""',
          position: "absolute",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(0, 173, 181, 0.15) 0%, transparent 70%)",
          top: "-250px",
          right: "-250px",
          borderRadius: "50%",
          animation: "pulse 4s ease-in-out infinite",
          filter: "blur(40px)",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(236, 64, 122, 0.15) 0%, transparent 70%)",
          bottom: "-200px",
          left: "-200px",
          borderRadius: "50%",
          animation: "pulse 4s ease-in-out infinite 2s",
          filter: "blur(40px)",
        },
        
        // Floating Particles
        "& .particle": {
          position: "absolute",
          background: "rgba(0, 173, 181, 0.3)",
          borderRadius: "50%",
          pointerEvents: "none",
          animation: "float 20s infinite ease-in-out",
        },
        
        "@keyframes pulse": {
          "0%, 100%": { 
            transform: "scale(1)", 
            opacity: 0.5 
          },
          "50%": { 
            transform: "scale(1.1)", 
            opacity: 0.8 
          },
        },
        
        "@keyframes float": {
          "0%, 100%": { 
            transform: "translate(0, 0) rotate(0deg)",
            opacity: 0.3,
          },
          "33%": { 
            transform: "translate(30px, -30px) rotate(120deg)",
            opacity: 0.6,
          },
          "66%": { 
            transform: "translate(-20px, 20px) rotate(240deg)",
            opacity: 0.4,
          },
        },
        
        "@keyframes shimmer": {
          "0%": { 
            backgroundPosition: "-1000px 0" 
          },
          "100%": { 
            backgroundPosition: "1000px 0" 
          },
        },
      }}
    >
      {/* Decorative Particles */}
      <Box
        className="particle"
        sx={{
          width: "4px",
          height: "4px",
          top: "20%",
          left: "15%",
          animationDelay: "0s",
          animationDuration: "15s",
        }}
      />
      <Box
        className="particle"
        sx={{
          width: "6px",
          height: "6px",
          top: "60%",
          left: "80%",
          animationDelay: "2s",
          animationDuration: "18s",
        }}
      />
      <Box
        className="particle"
        sx={{
          width: "3px",
          height: "3px",
          top: "40%",
          left: "70%",
          animationDelay: "4s",
          animationDuration: "20s",
        }}
      />
      <Box
        className="particle"
        sx={{
          width: "5px",
          height: "5px",
          top: "80%",
          left: "20%",
          animationDelay: "6s",
          animationDuration: "16s",
        }}
      />
      <Box
        className="particle"
        sx={{
          width: "4px",
          height: "4px",
          top: "30%",
          left: "40%",
          animationDelay: "3s",
          animationDuration: "22s",
        }}
      />

      {/* Grid Pattern Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0, 173, 181, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 173, 181, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          pointerEvents: "none",
          opacity: 0.5,
        }}
      />

      <Container maxWidth="sm">
        <Zoom in timeout={600}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              background: "rgba(255, 255, 255, 0.03)",
              backdropFilter: "blur(40px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: `
                0 8px 32px 0 rgba(0, 0, 0, 0.37),
                inset 0 1px 0 rgba(255, 255, 255, 0.1),
                0 0 0 1px rgba(0, 173, 181, 0.1)
              `,
              position: "relative",
              zIndex: 1,
              
              // Subtle shimmer effect on hover
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: `
                  0 12px 48px 0 rgba(0, 0, 0, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.15),
                  0 0 0 1px rgba(0, 173, 181, 0.3)
                `,
                transform: "translateY(-2px)",
              },
              
              // Top border gradient animation
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #00adb5 0%, #ec407a 50%, #00adb5 100%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 3s linear infinite",
                zIndex: 2,
              },
              
              // Corner accent
              "&::after": {
                content: '""',
                position: "absolute",
                top: 0,
                right: 0,
                width: "120px",
                height: "120px",
                background: "radial-gradient(circle at top right, rgba(0, 173, 181, 0.1) 0%, transparent 70%)",
                pointerEvents: "none",
              },
            }}
          >
            {/* Content wrapper with fade animation */}
            <Fade in timeout={800}>
              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {children}
              </Box>
            </Fade>

            {/* Bottom gradient accent */}
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "6px",
                background: "linear-gradient(90deg, #00adb5 0%, #ec407a 50%, #00adb5 100%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 3s linear infinite",
              }}
            />
          </Paper>
        </Zoom>
      </Container>

      {/* Decorative Corner Elements */}
      <Box
        sx={{
          position: "absolute",
          top: 20,
          left: 20,
          width: "60px",
          height: "60px",
          border: "2px solid rgba(0, 173, 181, 0.2)",
          borderRight: "none",
          borderBottom: "none",
          pointerEvents: "none",
          animation: "pulse 3s ease-in-out infinite",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: 20,
          right: 20,
          width: "60px",
          height: "60px",
          border: "2px solid rgba(236, 64, 122, 0.2)",
          borderLeft: "none",
          borderTop: "none",
          pointerEvents: "none",
          animation: "pulse 3s ease-in-out infinite 1.5s",
        }}
      />
    </Box>
  );
}