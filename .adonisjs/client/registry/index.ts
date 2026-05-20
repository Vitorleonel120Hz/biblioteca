/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'access_tokens.store': {
    methods: ["POST"],
    pattern: '/session',
    tokens: [{"old":"/session","type":0,"val":"session","end":""}],
    types: placeholder as Registry['access_tokens.store']['types'],
  },
  'access_tokens.destroy': {
    methods: ["DELETE"],
    pattern: '/session',
    tokens: [{"old":"/session","type":0,"val":"session","end":""}],
    types: placeholder as Registry['access_tokens.destroy']['types'],
  },
  'user.index': {
    methods: ["GET","HEAD"],
    pattern: '/user',
    tokens: [{"old":"/user","type":0,"val":"user","end":""}],
    types: placeholder as Registry['user.index']['types'],
  },
  'user.create': {
    methods: ["GET","HEAD"],
    pattern: '/user/create',
    tokens: [{"old":"/user/create","type":0,"val":"user","end":""},{"old":"/user/create","type":0,"val":"create","end":""}],
    types: placeholder as Registry['user.create']['types'],
  },
  'user.store': {
    methods: ["POST"],
    pattern: '/user',
    tokens: [{"old":"/user","type":0,"val":"user","end":""}],
    types: placeholder as Registry['user.store']['types'],
  },
  'user.show': {
    methods: ["GET","HEAD"],
    pattern: '/user/:id',
    tokens: [{"old":"/user/:id","type":0,"val":"user","end":""},{"old":"/user/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['user.show']['types'],
  },
  'user.edit': {
    methods: ["GET","HEAD"],
    pattern: '/user/:id/edit',
    tokens: [{"old":"/user/:id/edit","type":0,"val":"user","end":""},{"old":"/user/:id/edit","type":1,"val":"id","end":""},{"old":"/user/:id/edit","type":0,"val":"edit","end":""}],
    types: placeholder as Registry['user.edit']['types'],
  },
  'user.update': {
    methods: ["PUT","PATCH"],
    pattern: '/user/:id',
    tokens: [{"old":"/user/:id","type":0,"val":"user","end":""},{"old":"/user/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['user.update']['types'],
  },
  'user.destroy': {
    methods: ["DELETE"],
    pattern: '/user/:id',
    tokens: [{"old":"/user/:id","type":0,"val":"user","end":""},{"old":"/user/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['user.destroy']['types'],
  },
  'livro.index': {
    methods: ["GET","HEAD"],
    pattern: '/livro',
    tokens: [{"old":"/livro","type":0,"val":"livro","end":""}],
    types: placeholder as Registry['livro.index']['types'],
  },
  'livro.create': {
    methods: ["GET","HEAD"],
    pattern: '/livro/create',
    tokens: [{"old":"/livro/create","type":0,"val":"livro","end":""},{"old":"/livro/create","type":0,"val":"create","end":""}],
    types: placeholder as Registry['livro.create']['types'],
  },
  'livro.store': {
    methods: ["POST"],
    pattern: '/livro',
    tokens: [{"old":"/livro","type":0,"val":"livro","end":""}],
    types: placeholder as Registry['livro.store']['types'],
  },
  'livro.show': {
    methods: ["GET","HEAD"],
    pattern: '/livro/:id',
    tokens: [{"old":"/livro/:id","type":0,"val":"livro","end":""},{"old":"/livro/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['livro.show']['types'],
  },
  'livro.edit': {
    methods: ["GET","HEAD"],
    pattern: '/livro/:id/edit',
    tokens: [{"old":"/livro/:id/edit","type":0,"val":"livro","end":""},{"old":"/livro/:id/edit","type":1,"val":"id","end":""},{"old":"/livro/:id/edit","type":0,"val":"edit","end":""}],
    types: placeholder as Registry['livro.edit']['types'],
  },
  'livro.update': {
    methods: ["PUT","PATCH"],
    pattern: '/livro/:id',
    tokens: [{"old":"/livro/:id","type":0,"val":"livro","end":""},{"old":"/livro/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['livro.update']['types'],
  },
  'livro.destroy': {
    methods: ["DELETE"],
    pattern: '/livro/:id',
    tokens: [{"old":"/livro/:id","type":0,"val":"livro","end":""},{"old":"/livro/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['livro.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
