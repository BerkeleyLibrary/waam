import { combineReducers } from 'redux';

import manuscripts from './manuscripts';
import authors from './authors';
import subjects from './subjects';
import locale from './locale';
import auth from './auth';
import logins from './logins';
import users from './users';
import nisbas from './nisbas';
import groups from './groups';
import crossReferences from './crossReferences';

const appReducers = combineReducers({
    manuscripts,
    locale,
    authors,
    subjects,
    auth,
    logins,
    users,
    nisbas,
    groups,
    crossReferences,
});

export default appReducers;
