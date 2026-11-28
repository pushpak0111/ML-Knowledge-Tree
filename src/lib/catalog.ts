import treeJson from '../data/tree.json';
import { loadContentFiles } from './loadContent';
import { inspectKnowledge } from './validateKnowledge';

export const catalog = inspectKnowledge(treeJson, loadContentFiles());
