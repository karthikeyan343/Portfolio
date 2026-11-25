import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { mernStackNodes } from '../../data/skillsData';

const SHORT_ROLES = {
  M: 'NoSQL',
  E: 'REST API',
  R: 'Frontend',
  N: 'Runtime',
};

/**
 * Compact 4-column MERN stack architecture bar designed for mobile viewports.
 */
export default function MobileMernStrip() {
  return (
    <Box
      sx={{
        p: 1.5,
        mb: 1.5,
        borderRadius: '16px',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        border: '1px solid #e2e8f0',
        boxShadow: '0 6px 20px -6px rgba(15, 23, 42, 0.07)',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.1 }}>
        <Typography sx={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a', lineHeight: 1.2 }}>
          MERN Full-Stack Pipeline
        </Typography>
        <Chip
          label="CORE STACK"
          size="small"
          sx={{
            height: 20,
            bgcolor: 'rgba(37, 99, 235, 0.08)',
            color: 'primary.main',
            border: '1px solid rgba(37, 99, 235, 0.22)',
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: '0.6rem',
          }}
        />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0.8 }}>
        {mernStackNodes.map((tech) => (
          <Box
            key={tech.name}
            sx={{
              py: 0.9,
              px: 0.5,
              borderRadius: '12px',
              bgcolor: '#ffffff',
              border: '1px solid #e2e8f0',
              textAlign: 'center',
            }}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                mx: 'auto',
                mb: 0.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: '#f8fafc',
                border: `1.5px solid ${tech.color}`,
              }}
            >
              <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: tech.color, lineHeight: 1 }}>
                {tech.letter}
              </Typography>
            </Box>
            <Typography noWrap sx={{ fontWeight: 700, fontSize: '0.68rem', color: '#0f172a', lineHeight: 1.2 }}>
              {tech.name.replace('.js', '')}
            </Typography>
            <Typography noWrap sx={{ fontSize: '0.58rem', color: '#64748b', lineHeight: 1.2, mt: 0.15 }}>
              {SHORT_ROLES[tech.letter]}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
