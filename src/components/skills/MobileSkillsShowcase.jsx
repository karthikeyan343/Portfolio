import React, { useState } from 'react';
import { Box, Stack, Typography, Chip } from '@mui/material';
import MobileMernStrip from './MobileMernStrip';

const TIER_STYLES = {
  'Core Stack': { dot: '#2563eb', bg: 'rgba(37, 99, 235, 0.08)', border: 'rgba(37, 99, 235, 0.22)', text: '#1d4ed8' },
  Advanced: { dot: '#059669', bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.22)', text: '#047857' },
  Proficient: { dot: '#64748b', bg: '#f1f5f9', border: '#e2e8f0', text: '#475569' },
};

/**
 * Compact mobile skills showcase reducing vertical height while preserving all skills and interactive detail inspection.
 */
export default function MobileSkillsShowcase({ activeTab, categoryCards }) {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const showMern = activeTab === 'all' || activeTab === 'frontend' || activeTab === 'backend';
  const visibleCards = categoryCards.filter((c) => activeTab === 'all' || activeTab === c.id);

  const handleToggleSkill = (cardId, skill) => {
    setSelectedSkill((prev) =>
      prev && prev.cardId === cardId && prev.name === skill.name
        ? null
        : { cardId, ...skill }
    );
  };

  return (
    <Box>
      {showMern && <MobileMernStrip />}

      <Stack spacing={1.25}>
        {visibleCards.map((card) => {
          const activeDetail = selectedSkill && selectedSkill.cardId === card.id ? selectedSkill : null;

          return (
            <Box
              key={card.id}
              sx={{
                p: 1.5,
                borderRadius: '16px',
                bgcolor: '#ffffff',
                border: '1px solid #e2e8f0',
                boxShadow: '0 6px 20px -6px rgba(15, 23, 42, 0.06)',
              }}
            >
              {/* Compact Category Header */}
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: '8px',
                      bgcolor: 'rgba(37, 99, 235, 0.08)',
                      color: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      '& svg': { fontSize: '1rem' },
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Typography
                    noWrap
                    sx={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', lineHeight: 1.2 }}
                  >
                    {card.title}
                  </Typography>
                </Box>
                <Chip
                  label={card.categoryBadge}
                  size="small"
                  sx={{
                    height: 19,
                    ml: 1,
                    flexShrink: 0,
                    bgcolor: 'rgba(37, 99, 235, 0.06)',
                    color: 'primary.main',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    fontSize: '0.56rem',
                    border: '1px solid rgba(37, 99, 235, 0.18)',
                  }}
                />
              </Box>

              {/* Compact Wrapped Skill Chips */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                {card.skills.map((skill) => {
                  const tierStyle = TIER_STYLES[skill.tier] || TIER_STYLES.Proficient;
                  const isSelected = activeDetail && activeDetail.name === skill.name;

                  return (
                    <Box
                      key={skill.name}
                      component="button"
                      type="button"
                      onClick={() => handleToggleSkill(card.id, skill)}
                      sx={{
                        appearance: 'none',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.65,
                        px: 1,
                        py: 0.55,
                        borderRadius: '10px',
                        bgcolor: isSelected ? 'rgba(37, 99, 235, 0.08)' : '#f8fafc',
                        border: '1px solid',
                        borderColor: isSelected ? 'primary.main' : '#e2e8f0',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Box
                        sx={{
                          minWidth: 22,
                          height: 20,
                          px: 0.45,
                          borderRadius: '6px',
                          bgcolor: '#ffffff',
                          border: '1px solid #e2e8f0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 800,
                          fontSize: '0.62rem',
                          color: skill.color || '#2563eb',
                        }}
                      >
                        {skill.badge}
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontWeight: 700,
                          fontSize: '0.74rem',
                          color: '#0f172a',
                          lineHeight: 1.15,
                        }}
                      >
                        {skill.name}
                      </Typography>
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          bgcolor: tierStyle.dot,
                          flexShrink: 0,
                        }}
                      />
                    </Box>
                  );
                })}
              </Box>

              {/* Inline Tap-to-Inspect Skill Detail */}
              {activeDetail && (
                <Box
                  sx={{
                    mt: 1,
                    px: 1.1,
                    py: 0.65,
                    borderRadius: '8px',
                    bgcolor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                  }}
                >
                  <Typography sx={{ fontSize: '0.72rem', color: '#334155', lineHeight: 1.3 }}>
                    <Box component="span" sx={{ fontWeight: 700, color: '#0f172a' }}>
                      {activeDetail.name}:
                    </Box>{' '}
                    {activeDetail.role}
                  </Typography>
                  <Chip
                    label={activeDetail.tier}
                    size="small"
                    sx={{
                      height: 18,
                      flexShrink: 0,
                      fontSize: '0.6rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 600,
                      bgcolor: (TIER_STYLES[activeDetail.tier] || TIER_STYLES.Proficient).bg,
                      color: (TIER_STYLES[activeDetail.tier] || TIER_STYLES.Proficient).text,
                      border: '1px solid',
                      borderColor: (TIER_STYLES[activeDetail.tier] || TIER_STYLES.Proficient).border,
                    }}
                  />
                </Box>
              )}
            </Box>
          );
        })}
      </Stack>

      {/* Compact Proficiency Tier Legend */}
      <Stack
        direction="row"
        spacing={1.5}
        justifyContent="center"
        alignItems="center"
        flexWrap="wrap"
        useFlexGap
        sx={{ mt: 1.5 }}
      >
        {Object.entries(TIER_STYLES).map(([tier, style]) => (
          <Box key={tier} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
            <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: style.dot }} />
            <Typography sx={{ fontSize: '0.66rem', color: '#64748b', fontWeight: 600 }}>
              {tier}
            </Typography>
          </Box>
        ))}
        <Typography sx={{ fontSize: '0.64rem', color: '#94a3b8' }}>
          • Tap skill for info
        </Typography>
      </Stack>
    </Box>
  );
}
