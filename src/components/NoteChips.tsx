import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { colors } from '../constants/colors';

// Chips das notas de um acorde/escala com o grau de cada uma logo acima
// (T, 3m, 5J…), no mesmo padrão da lista do Campo Harmônico: o grau na cor
// do chip. A primeira nota é a tônica (laranja). Altura fixa mesmo sem
// notas, pra tela não "pular" quando a linha aparece/some.
//
// Todos os chips têm a MESMA largura, dimensionada para 7 notas (máximo de
// Escalas e Acordes) caberem numa linha só, e com espaço para a grafia mais
// longa (3 caracteres: "F##", "Bbb"). A nota fica centralizada no chip.

interface Props {
  notes: string[];
  degrees: string[];
}

const MAX_NOTES = 7;
const GAP = 6;
const SCREEN_PADDING = 24; // paddingHorizontal de Acordes e Escalas
const MAX_CHIP_WIDTH = 44;

export function NoteChips({ notes, degrees }: Props) {
  const { width } = useWindowDimensions();
  const available = width - SCREEN_PADDING * 2 - GAP * (MAX_NOTES - 1);
  const chipWidth = Math.min(MAX_CHIP_WIDTH, Math.floor(available / MAX_NOTES));

  return (
    <View style={styles.row}>
      {notes.map((n, i) => {
        const color = i === 0 ? colors.primary.orange : colors.secondary.darkBlue;
        return (
          <View key={`${n}${i}`} style={[styles.cell, { width: chipWidth }]}>
            <Text style={[styles.degree, { color }]} numberOfLines={1}>{degrees[i] ?? ''}</Text>
            <View style={[styles.chip, { backgroundColor: color }]}>
              <Text style={styles.chipText} numberOfLines={1} adjustsFontSizeToFit>{n}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: GAP,
    marginBottom: 6,
    minHeight: 50,
  },
  cell: {
    alignItems: 'center',
  },
  degree: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 2,
  },
  chip: {
    alignSelf: 'stretch',
    paddingVertical: 6,
    paddingHorizontal: 2,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.neutral.white,
  },
});
