#!/usr/bin/env python3
"""[giro 2695 · PO-2922] SUONI DEL CAMPO generati da noi, da mettere SOPRA le registrazioni CC0 del giro 149. Misurato: i calci registrati hanno quasi
tutta l'energia sotto i 200 Hz, che l'altoparlante di un telefono non rende; la rete durava 0,4 s con una sola variante.
 - cuoio: lo schiocco del piede sul pallone (250-2500 Hz); - rete: il pallone che si infila e la maglia che trema (1 s);
 - guanto: lo schiaffo della parata; - tonfo: il corpo che cade; - scivolata: tacchetti e fianco sull'erba."""
import numpy as np
from genera import SR, bp, lp, hp, bagna, CORTA, scrivi
def due(x, k=.12): return bagna(x, CORTA, k)
def cuoio(sm, f):
    r = np.random.default_rng(sm); n = int(.16 * SR); t = np.arange(n) / SR; giu = 1 + .5 * np.exp(-t / .006)
    x = 1.0 * np.sin(2 * np.pi * np.cumsum(f * giu) / SR) * np.exp(-t / .028) + .6 * np.sin(2 * np.pi * np.cumsum(f * 2.3 * giu) / SR) * np.exp(-t / .014)
    x += bp(r.standard_normal(n), 700, 3200) * np.exp(-t / .006) * 1.7; return due(np.tanh(1.6 * x) * np.minimum(1, t / .0005))
def rete(sm):
    r = np.random.default_rng(sm); n = int(1.1 * SR); t = np.arange(n) / SR; o = r.standard_normal(n)
    sw = bp(o, 1200, 6500) * (np.minimum(1, t / .012) * np.exp(-t / .13)); trema = bp(r.standard_normal(n), 900, 4200) * np.exp(-t / .30) * (.5 + .5 * np.sin(2 * np.pi * r.uniform(11, 15) * t * (1 - .3 * t))) ** 2 * .42
    corpo = bp(r.standard_normal(n), 140, 520) * np.exp(-t / .045) * 2.2; fili = sum(np.where(t > d, bp(o, 2500, 7000, 1) * np.exp(-np.maximum(0, t - d) / .008), 0) * g for d, g in zip(np.sort(r.uniform(.02, .5, 9)), r.uniform(.15, .5, 9)))
    return due(sw + trema + corpo + fili, .15)
def guanto(sm):
    r = np.random.default_rng(sm); n = int(.22 * SR); t = np.arange(n) / SR; x = bp(r.standard_normal(n), 500, 2600) * np.exp(-t / .012) * 1.8 + np.sin(2 * np.pi * np.cumsum(230 * (1 + .6 * np.exp(-t / .01))) / SR) * np.exp(-t / .035)
    return due(np.tanh(1.5 * x) * np.minimum(1, t / .0006), .15)
def tonfo(sm):
    r = np.random.default_rng(sm); n = int(.4 * SR); t = np.arange(n) / SR; return due(np.tanh(1.3 * (np.sin(2 * np.pi * np.cumsum(150 * (1 + .4 * np.exp(-t / .02))) / SR) * np.exp(-t / .06) + bp(r.standard_normal(n), 200, 1400) * np.exp(-t / .07) * .9)) * np.minimum(1, t / .003), .1)
def scivolata(sm):
    r = np.random.default_rng(sm); n = int(.55 * SR); t = np.arange(n) / SR; gr = np.convolve(np.abs(r.standard_normal(n)) > 3.1, np.ones(90), 'same')
    x = bp(r.standard_normal(n), 500, 4200) * (.35 + .5 * np.minimum(1.5, gr)) * np.minimum(1, t / .05) * np.exp(-np.maximum(0, t - .16) / .11); return due(x, .08)
ELENCO = [('cuoio-1', lambda: cuoio(1, 260), 1), ('cuoio-2', lambda: cuoio(2, 290), 1), ('cuoio-3', lambda: cuoio(3, 235), 1), ('rete-2', lambda: rete(4), 1), ('rete-3', lambda: rete(5), 1),
          ('guanto-1', lambda: guanto(6), 1), ('guanto-2', lambda: guanto(7), 1), ('tonfo-1', lambda: tonfo(8), 1), ('scivolata-1', lambda: scivolata(9), 1), ('scivolata-2', lambda: scivolata(10), 1)]
if __name__ == '__main__': scrivi(ELENCO, 'campo', 'campo.', 2695)
